<template>

    <div class="icons">

        <div class="dropdown-setting">
            <button class="icon-button mx-4" @click="toggleDropdown12">⚙️</button>
            <div v-if="dropdownActive" class="dropdown-menu mt-5 text-gray-800">
                <!-- Language Selection -->
                <div
                    class="flex justify-between items-center space-x-2 my-2 border-b pb-5 border-solid border-violet-700">
                    <span class="mr-2">{{ $t('language.language') }}</span>
                    <div class=" flex items-center space-x-2 ">
                        <img v-if="selectedLanguageImage" :src="selectedLanguageImage" alt="Selected Language"
                            class="selected-language-image" />
                        <select v-model="selectedLanguage" @change="onLanguageChange">
                            <option v-for="language in languages" :key="language.value" :value="language.value">
                                {{ language.text }}
                            </option>
                    
                    </select>
                </div>
                </div>
                <!-- Checkbox Option (example for toggling some setting) -->
                <div class="flex justify-between items-center space-x-2 mb-2">
                    <span>{{ $t('language.something') }}</span>
                    <input type="checkbox" class="toggle-checkbox" checked />
                </div>
                <!-- Theme Toggle -->
                <div class="flex justify-between items-center space-x-2">
                    <span>{{ $t('language.thame') }}</span>
                    <select class="bg-gray-800 text-gray-400 rounded p-1 h-10 cursor-pointer w-10">
                        <option value="dark">Dark</option>
                        <option value="light">Light</option>
                    </select>
                </div>


            </div>
        </div>
        
    </div>



</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue';
const dropdownActive = ref(false);
const checkboxSetting = ref(false);

const toggleDropdown12 = () => {
    dropdownActive.value = !dropdownActive.value;
};

const dropdownVisible = ref(false);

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
    background-color: none;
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
  background-color: #fff;
  font-size: 1rem;
}


.dropdown {
    /* position: absolute; */
    background-color: #a7a2a2;
    padding: 10px;
    border-radius: 6px;
    margin-top: 5px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
}

.dropdown-item {
    padding: 5px 10px;
    color: white;
    cursor: pointer;
    transition: background-color 0.3s ease;

}

.dropdown-item:hover {
    background-color: #ff6700;
}

.dropdown-item.active {
    background-color: #7f3aec;
}

.icons {
    display: flex;
    gap: 10px;
}

.icon-button {
    background: none;
    border: none;
    color: #cccccc;
    font-size: 20px;
    cursor: pointer;
    transition: color 0.3s ease;
}

.icon-button:hover {
    color: white;
}

.icons {
    display: flex;
    justify-content: center;
    align-items: center;
}

.icon-button {
    background: none;
    border: none;
    font-size: 20px;
    cursor: pointer;
    margin-right: 10px;
    height: 30px;
}

.dropdown-setting {
    position: relative;
    background-color: #252222;
}

.dropdown-menu {
    position: absolute;
    top: 100%;
    right: 0;
    background-color: #e7dede;
    border: 1px solid #ccc;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 300px;
    border-radius: 5px;
    z-index: 1000;
}

.dropdown-menu button:hover {
    background-color: #f0f0f0;
}

@keyframes spin {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}

.animate-spin {
    animation: spin 1s linear infinite;
}

.logo {
    display: flex;
    align-items: center;
}

.logo-img {
    height: 40px;
    margin-right: 10px;
}

.logo-text {
    font-size: 1.5rem;
    font-weight: bold;
}

/* Add dark mode styles */
.dark {
    background-color: #333;
    color: white;
}


.toggle-checkbox {
    width: 2rem;
    height: 1rem;
    background-color: #374151;
    border-radius: 9999px;
    position: relative;
    outline: none;
    appearance: none;
    cursor: pointer;
}

.toggle-checkbox:checked {
    background-color: #22c55e;
}

.toggle-checkbox:checked::after {
    content: '';
    position: absolute;
    top: 0.125rem;
    left: 1rem;
    width: 0.75rem;
    height: 0.75rem;
    background-color: white;
    border-radius: 50%;
}

.toggle-checkbox::after {
    content: '';
    position: absolute;
    top: 0.125rem;
    left: 0.125rem;
    width: 0.75rem;
    height: 0.75rem;
    background-color: white;
    border-radius: 50%;
    transition: left 0.2s ease;
}
</style>