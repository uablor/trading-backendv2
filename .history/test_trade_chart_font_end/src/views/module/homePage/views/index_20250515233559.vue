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
