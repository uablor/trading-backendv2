<template>
  <div class="custom-select">
    <div class="select-wrapper">
      <img 
        v-if="selectedLanguageImage" 
        :src="selectedLanguageImage" 
        alt="Selected Language" 
        class="selected-language-image"
      />
      <select v-model="selectedLanguage" @change="onLanguageChange">
        <option 
          v-for="language in languages" 
          :key="language.value" 
          :value="language.value"
        >
          {{ language.text }}
        </option>
      </select>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useI18n } from "vue-i18n";

// Language data
import enImage from "@/assets/image/english.jpeg";
import laImage from "@/assets/image/laos.png";
import thImage from "@/assets/image/thai.png";

const languages = [
  { text: "English", value: "en", image: enImage },
  { text: "Lao", value: "la", image: laImage },
  { text: "Thai", value: "th", image: thImage },
];

const { locale } = useI18n();
const selectedLanguage = ref(locale.value);

const selectedLanguageImage = computed(() => {
  const lang = languages.find((lang) => lang.value === selectedLanguage.value);
  return lang ? lang.image : null;
});

// Handle language change
const onLanguageChange = () => {
  locale.value = selectedLanguage.value;
  localStorage.setItem("locale", selectedLanguage.value);
};
</script>

<style scoped>
.custom-select {
  z-index: 9999;
  width: 150px;
}

.select-wrapper {
  display: flex;
  align-items: center;
}

.selected-language-image {
  width: 30px;
  height: 20px;
  margin-right: 0.5rem;
}

select {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  /* background-color: #fff; */
  font-size: 1rem;
}
</style>
