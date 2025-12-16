<template>
  <div class="app">
    <div v-if="showNavbarAndSidebar">
      <div class="navbar">
        <Navbar />
      </div>
      <div class="content gg">
        <div class="sidebar">
          <Sidebar />
        </div>
        <div class="ml-[100px] w-full">
          <RouterView />
        </div>
      </div>
    </div>

    <!-- Show only the RouterView component when on the login or register route -->
    <div class="background_of_public_route" v-if="!showNavbarAndSidebar">
      <RouterView />
    </div>
  </div>
  <!-- <Navbar /> -->
</template>

<script setup>
import { useRoute } from 'vue-router';
import { computed, ref } from 'vue';
import Navbar from "./components/Navbar/Navbar.vue";
import Sidebar from "./components/Sidebar/Sidebar.vue";
import Footer from './components/Footer/Footer.vue';

const route = useRoute();
const token = ref(localStorage.getItem("access") ?? false);
// Define public routes
const publicRoutes = ['/login', '/register', '/'];

// Determine whether to show the Navbar and Sidebar
const showNavbarAndSidebar = computed(() => {
  return token.value && !publicRoutes.includes(route.path);
});

</script>

<style scoped>


.content {
  display: flex;
  justify-content: space-between;
}

.background_of_public_route {
  background-color: #1f1f1f;
}
.gg{
  
}
.sidebar {
  margin-right: 10px;
  height: 550px;
  position: fixed;
  width: 154px;
  z-index: 10000;
}

.chart_trading,
.buy_sell,
.sidebar {
  overflow: hidden;
}
</style>
