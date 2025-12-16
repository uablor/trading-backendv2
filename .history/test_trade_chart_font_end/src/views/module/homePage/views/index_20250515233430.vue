<template>
  <!-- Header Section -->
<header class="flex flex-col sm:flex-row items-center justify-between px-4 sm:px-8 py-4 bg-gray-900 text-white">
  <!-- Logo -->
  <div class="flex items-center space-x-2 mb-4 sm:mb-0">
    <img src="@/assets/image/logo/R.png" alt="BX Trade" class="w-8 h-8 sm:w-10 sm:h-10" />
    <span class="text-lg sm:text-xl font-bold">{{ $t('header.logoText') }}</span>
  </div>

  <!-- Right-side Buttons -->
  <div class="flex items-center space-x-2 sm:space-x-4">
    <!-- Language Switcher -->
    <div class="mr-2 sm:mr-4">
      <LanguagesLogo />
    </div>

    <!-- Login Button -->
    <button
      class="bg-transparent border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-3 py-1 rounded text-sm sm:text-base"
      @click="triggerLogin"
    >
      {{ $t('header.login') }}
    </button>

    <!-- Sign Up Button -->
    <button
      class="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded text-sm sm:text-base"
      @click="triggerRegister"
    >
      {{ $t('header.signUp') }}
    </button>
  </div>
</header>

  <div class="app-container text-white">
    <!-- Hero Section -->
    <mainComponent />
    <tablevalueComponent />
  </div>
</template>

<script setup>
import LanguagesLogo from "../../../../components/Languages.logo.vue";
import { ref, onMounted, watch } from "vue";
import mainComponent from "../components/main.component.vue";
import tablevalueComponent from "../components/tablevalue.component.vue";
import router from "@/router";
// import Login from "../Model_Login/Login.vue";
// const offcanvasLogin = ref(null);
const triggerLogin = async () => {
  await router.push("/login");
  // await window.location.reload(); 
};
const triggerRegister = async () => {
  await router.push("/register")
  // await window.location.reload();
}

</script>
<style scoped>
.header-buttons{
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.gg{
  border: 2px solid red;

}


body {
  margin: 0;
  font-family: "Poppins", sans-serif;
  background-color: #101010;
  color: #ffffff;
}

.app-container {
  max-width: 1200px;
  margin: auto;
  padding: 0 20px;
  padding-top: 50px;
}

/* Header Section */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: fixed;
  padding: 20px 35px;
  width: 1350px;
  top: 0;
  z-index: 1;
  background-color: #1f1f1f;
  color: #ffffff;
  /* z-index: 99; */
  /* border: 3px solid red */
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

.header-buttons .btn {
  margin-left: 10px;
  padding: 10px 20px;
  border-radius: 5px;
  border: none;
  cursor: pointer;
}

.btn-login {
  background: rgb(152, 26, 202);
  color: #ffffff;
  /* border: 2px solid #fa0000; */
}

.btn-signup {
  background-color: #0ddf30;
  color: #ffffff;
}
</style>
