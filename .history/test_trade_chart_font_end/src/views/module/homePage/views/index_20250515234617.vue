<template>
  <!-- Header Section -->
  <header class="header">
    <div class="logo">
      <img src="@/assets/image/logo/R.png" alt="BX Trade" class="logo-img" />
      <span class="logo-text">{{ $t('header.logoText') }}</span>
    </div>
    
    <div class="header-buttons">
      <div class="languages-logo mr-6"> 
        <LanguagesLogo />
      </div>
      <button class="btn btn-login" @click="triggerLogin">{{ $t('header.login') }}</button>
      <button class="btn btn-signup" @click="triggerRegister">{{ $t('header.signUp') }}</button>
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
  width: 100%; /* เปลี่ยนจาก 1350px เป็น 100% */
  top: 0;
  z-index: 1;
  background-color: #181717;
  color: #ffffff;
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

.header-buttons {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-right: 130px;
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
}

.btn-signup {
  background-color: #0ddf30;
  color: #ffffff;
}

/* Responsive Styles for Smaller Screens */
@media (max-width: 1024px) {
  .header {
    padding: 20px 20px; /* ลดขนาด padding */
    flex-direction: column; /* ทำให้ header เป็นแนวตั้ง */
    align-items: flex-start; /* จัดตำแหน่งให้ชิดซ้าย */
  }

  .logo-text {
    font-size: 1.25rem; /* ลดขนาดตัวอักษรของ logo */
  }

  .header-buttons {
    flex-direction: column; /* เปลี่ยนปุ่มเป็นแนวตั้ง */
    align-items: center; /* จัดปุ่มให้ตรงกลาง */
    margin-top: 10px;
  }

  .header-buttons .btn {
    margin-left: 0;
    margin-top: 10px;
    width: 100%; /* ปรับให้ปุ่มกว้างเต็มหน้าจอ */
  }
}

@media (max-width: 768px) {
  /* .logo-img {
    height: 30px; /* ลดขนาดโลโก้ */
  }

  .logo-text {
    font-size: 1.2rem; /* ลดขนาดข้อความใน logo */
  }

  .header-buttons {
    gap: 12px; /* ลดช่องว่างระหว่างปุ่ม */
  }

  .header-buttons .btn {
    font-size: 14px; /* ลดขนาดตัวอักษรในปุ่ม */
    padding: 8px 16px; /* ลดขนาด padding ของปุ่ม */
  } */
}

@media (max-width: 480px) {
  .logo-text {
    font-size: 1.1rem; /* ลดขนาดข้อความของ logo */
  }

  .header {
    padding: 15px 10px; /* ลดขนาด padding ของ header */
  }

  .header-buttons .btn {
    font-size: 13px; /* ลดขนาดตัวอักษรของปุ่ม */
    padding: 6px 12px; /* ลดขนาด padding ของปุ่ม */
  }

  .header-buttons {
    margin-top: 15px; /* เพิ่มช่องว่างระหว่างปุ่ม */
  }
}

</style>
