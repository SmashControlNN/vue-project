<script setup>
import { useMiniApp } from "vue-tg";
import { computed, ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useProfilesRepository } from '@/composables/useProfilesRepository'

const {
  getProfilesByTelegramId
} = useProfilesRepository()

const { initDataUnsafe, platform } = useMiniApp()

const user = computed(() => {
  return initDataUnsafe?.user || {}
})

const profile = ref(null)
const profileSignIn = ref(null)

const tgUser = ref(null)

const router = useRouter()


const goToSignIn = () => {
  router.push('/sign-in')
}

onMounted(async () => {
  tgUser.value = user.value.id
  profile.value = await getProfilesByTelegramId(user.value.id)
  profileSignIn.value = profile.value.full_name !== null
})
</script>

<template>
  <div class="home">
    <div class="home-title">
      <h2>Привет! Меня зовут Альфи.</h2>
      <p>Я помогу тебе разобраться</p>
      <div v-if="profileSignIn">
        <p>Твой профиль уже создан</p>
      </div>
      <div v-else>
        <p>Для начала давай познакомимся</p>
        <div class="sign-in-actions">
          <div class="tg-sign-in">
            <div class="tg-btn-img">
              <img src="/tg-logo.png" :height="20" alt="">
            </div>
            <div
                class="tg-btn-title"
                @click="goToSignIn"
            >
              Регистрация
            </div>
          </div>
<!--          <div class="blank-sign-in">-->
<!--            Анкета-->
<!--          </div>-->
        </div>
      </div>
    </div>
    <div class="alfy-hello">
      <img class="alfy-hello-img" src="/alfy_hello.webp" alt="Logo">
    </div>
  </div>
</template>

<style scoped>
.home {
  background: var(--tg-theme-bg-color, rgba(56, 106, 182, 0.65));
  color: var(--tg-theme-text-color, #fff);
  height: 100%;
  width: 100%;
  flex-grow: 1;
  position: relative;
  padding: 20px;
}
.alfy-hello {
  position: absolute;
  display: flex;
  justify-content: flex-end;
  bottom: 0;
  right: 0;
}
.alfy-hello-img {
  height: 250px;
}
.sign-in-actions {
  display: flex;
  margin-top: 2rem;
  justify-content: start;
  align-items: center;
  gap: 1rem;
}
.tg-sign-in {
  display: flex;
  flex-direction: row;
  gap: 0.5rem;
  border-radius: 2rem;
  padding: 0.5rem;
  background: var(--tg-theme-secondary-bg-color);
  justify-content: center;
  align-items: center;
}
.tg-btn-img {
  display: flex;
  justify-content: center;
  align-items: center;
}
.tg-sign-in:hover {
  cursor: pointer;
}
</style>