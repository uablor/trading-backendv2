<template>
  <!-- Header Section -->
  <header
    class="header flex flex-col sm:flex-row items-center sm:justify-between sm:items-center gap-4 sm:gap-0"
  >
    <!-- Logo -->
    <div class="logo flex items-center">
      <img
        src="@/assets/image/logo/R.png"
        alt="BX Trade"
        class="logo-img w-8 h-8 sm:w-10 sm:h-10"
      />
      <span class="logo-text text-lg sm:text-xl">{{ $t('header.logoText') }}</span>
    </div>

    <!-- Buttons -->
    <div
      class="header-buttons flex flex-col sm:flex-row items-center gap-2 sm:gap-4"
    >
      <div class="languages-logo mr-0 sm:mr-6">
        <LanguagesLogo />
      </div>
      <button
        class="btn btn-login text-sm sm:text-base w-full sm:w-auto"
        @click="triggerLogin"
      >
        {{ $t('header.login') }}
      </button>
      <button
        class="btn btn-signup text-sm sm:text-base w-full sm:w-auto"
        @click="triggerRegister"
      >
        {{ $t('header.signUp') }}
      </button>
    </div>
  </header>

  <!-- App content -->
  <div class="app-container text-white">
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
