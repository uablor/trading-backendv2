<template>
  <div class="chart-container">
      <div ref="chart" id="chart" class="chart"></div>
      <div ref="volumeChart" id="volume-chart" class="volume"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';
import { createChart } from 'lightweight-charts';

const chart = ref(null);
const volumeChart = ref(null);
const candleSeries = ref(null);
const volumeSeries = ref(null);
const seriesData = ref([]);
const reconnectAttempts = ref(0);
const maxReconnectAttempts = ref(10);

const initChart = async () => {
  await nextTick();

  // ✅ **สร้าง Chart หลักสำหรับแท่งเทียน**
  const chartContainer = document.getElementById('chart');

  chart.value = createChart(chartContainer, {
      width: 950,
      height: 400, // ✅ **ลดความสูงเพื่อให้เหลือที่สำหรับ Volume Bar**
      layout: {
          background: { color: '#1f1f1f' },
          textColor: '#fff',
      },
      grid: {
          vertLines: { color: 'rgba(102, 102, 102, 0.2)' },
          horzLines: { color: 'rgba(102, 102, 102, 0.2)' },
      },
      timeScale: {
          timeVisible: true,
          secondsVisible: false,
          rightOffset: 10,
      },
  });

  candleSeries.value = chart.value.addCandlestickSeries({
      upColor: '#07C95B',
      downColor: '#EE0B30',
      borderUpColor: '#07C95B',
      borderDownColor: '#EE0B30',
      wickUpColor: '#07C95B',
      wickDownColor: '#EE0B30',
  });

  // ✅ **สร้าง Chart แยกสำหรับ Volume Bar**
const volumeContainer = document.getElementById('volume-chart');

volumeChart.value = createChart(volumeContainer, {
    width: 950,
    height: 150, // ✅ **ลดขนาดของ Volume Chart**
    layout: {
        background: { color: '#1f1f1f' },
        textColor: '#fff',
    },
    grid: {
        vertLines: { color: 'rgba(102, 102, 102, 0.2)' },
        horzLines: { color: 'rgba(102, 102, 102, 0.2)' },
    },
    timeScale: {
        timeVisible: true,
        secondsVisible: false,
        rightOffset: 10,
    },
});

  volumeSeries.value = volumeChart.value.addHistogramSeries({
      color: '#26a69a',
      priceFormat: { type: 'volume' },
      priceScaleId: '',
  });

  // ✅ **ซิงค์ Time Scale ระหว่าง 2 กราฟ**
  const mainTimeScale = chart.value.timeScale();
  const volumeTimeScale = volumeChart.value.timeScale();
  mainTimeScale.subscribeVisibleTimeRangeChange((timeRange) => {
      volumeTimeScale.setVisibleRange(timeRange);
  });

  chart.value.timeScale().fitContent();
};

const fetchInitialData = async () => {
    try {
        const response = await fetch('http://127.0.0.1:8000/api/klines/');
        const data = await response.json();

        if (!data || data.length === 0) {
            console.error("❌ Error: API returned empty data");
            return;
        }

        seriesData.value = data.map(d => ({
            time: d.time,
            open: d.open,
            high: d.high,
            low: d.low,
            close: d.close,
        }));

        const volumeData = data.map(d => ({
            time: d.time,
            value: d.volume,
            color: d.open < d.close ? '#07C95B' : '#EE0B30',
        }));

        candleSeries.value.setData(seriesData.value);
        volumeSeries.value.setData(volumeData);

        // ✅ Ensure chart has data before setting visible range
        if (seriesData.value.length > 0) {
            chart.value.timeScale().fitContent();
        }
    } catch (error) {
        console.error("❌ Error fetching initial data:", error);
    }
};

const handleWebSocketData = (data) => {
    try {
        if (!data || !data.klines) {
            console.warn("⚠ No WebSocket data received");
            return;
        }

        const klines = data.klines;
        if (!klines.time || isNaN(klines.open) || isNaN(klines.close)) {
            console.warn("⚠ Invalid WebSocket data:", klines);
            return;
        }

        const klineData = {
            time: klines.time,
            open: parseFloat(klines.open),
            high: parseFloat(klines.high),
            low: parseFloat(klines.low),
            close: parseFloat(klines.close),
        };

        const volumeData = {
            time: klines.time,
            value: klines.volume ? parseFloat(klines.volume) : 0,
            color: klineData.open < klineData.close ? '#07C95B' : '#EE0B30',
        };

        candleSeries.value.update(klineData);
        volumeSeries.value.update(volumeData);
    } catch (err) {
        console.error('❌ Error processing WebSocket data:', err);
    }
};

const connectWebSocket = () => {
  const socket = new WebSocket('ws://127.0.0.1:9000/ws/klines/');

  socket.onopen = () => {
      console.log('✅ WebSocket connected');
  };

  socket.onmessage = (event) => {
      try {
          const data = JSON.parse(event.data);
          handleWebSocketData(data);
      } catch (err) {
          console.error('❌ Error parsing WebSocket message:', err);
      }
  };

  socket.onerror = (error) => {
      console.error('❌ WebSocket error:', error);
  };

  socket.onclose = () => {
      console.log('🔄 WebSocket disconnected, reconnecting...');
      setTimeout(connectWebSocket, 5000);
  };
};


onMounted(async () => {
  await initChart();
  fetchInitialData();
  connectWebSocket();
});
</script>

<style scoped>
.chart-container {
  display: flex;
  flex-direction: column;
  background-color: #1f1f1f;
}

.chart {
  cursor: crosshair;
}

.volume {
  /* margin-top: 10px; */
}
</style>
