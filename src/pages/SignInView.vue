<script setup>
import { useMiniApp } from "vue-tg";
import { computed, ref } from 'vue'
import { useProfilesRepository } from "@/composables/useProfilesRepository.js";

const { initDataUnsafe } = useMiniApp()

const user = computed(() => {
  return initDataUnsafe?.user || {}
})

const {
  createProfile
} = useProfilesRepository()

const firstName = ref(user.value?.first_name)
const lastName = ref(user.value?.last_name)
const fullName = ref(user.value?.first_name + ' ' + user.value?.last_name)
const phone = ref(user.value?.phone)
const city = ref('')
const profPosition = ref('')

const submitForm = () => {
  createProfile({
    telegram_id: user.value?.id,
    telegram_username: user.value?.username,
    first_name: firstName.value,
    last_name: lastName.value,
    full_name: fullName.value,
    avatar_url: user.value?.photo_url,
    role_id: 1,
    courses_completed: 0,
    total_points: 0,
    phone: phone.value,
    city: city.value,
    prof_position: profPosition.value
  })
}

</script>

<template>
<div class="registration-form">
  <div class="registration-title">
    Регистрация
  </div>
  <div class="registration-body">
    <div class="registration-input first-name">
      <input
          class="input-telegram"
          type="text"
          placeholder="Имя"
          v-model="firstName"
      >
    </div>
    <div class="registration-input last-name">
      <input
          class="input-telegram"
          type="text"
          placeholder="Фамилия"
          v-model="lastName"
      >
    </div>
    <div class="registration-input phone">
      <input
          class="input-telegram"
          type="text"
          placeholder="Номер телефона"
          v-model="phone"
      >
    </div>
    <div class="registration-input city">
      <input
          class="input-telegram"
          type="text"
          placeholder="Город"
          v-model="city"
      >
    </div>
    <div class="registration-input position">
      <input
          class="input-telegram"
          type="text"
          placeholder="Должность"
          v-model="profPosition"
      >
    </div>
    <div class="register-action">
      <div class="registration-button">
        <div @click="submitForm">Зарегистрироваться</div>
      </div>
    </div>
  </div>
</div>
</template>

<style scoped>
.registration-title {
  font-weight: bold;
  font-size: 1.5rem;
}
.registration-body {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.registration-form {
  background: var(--tg-theme-bg-color, rgba(56, 106, 182, 0.65));
  color: var(--tg-theme-text-color, #fff);
  height: 100%;
  width: 100%;
  flex-grow: 1;
  position: relative;
  padding: 20px;
}
.input-telegram {
  width: 100%;
  max-width: 400px;
  padding: 10px 15px;
  font-size: 16px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #111;
  background-color: #fff;
  border: 1.5px solid #ccc;
  border-radius: 20px;
  box-shadow: none;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  outline: none;
}

.input-telegram::placeholder {
  color: #999;
  opacity: 1;
}

.input-telegram:focus {
  border-color: #0088cc; /* Telegram blue */
  box-shadow: 0 0 6px rgba(0, 136, 204, 0.4);
}
.register-action {
  display: flex;
  justify-content: start;
}
.registration-button {
  background: var(--tg-theme-button-color, #4a90d6);
  margin-top: 1rem;
  padding: 0.5rem 0.8rem;
  border-radius: 1rem;
}
.registration-button div {
  color: var(--tg-theme-text-color, #fff);
}

</style>