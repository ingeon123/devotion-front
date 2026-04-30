<template>
  <AuthLayout
    :action-to="ROUTES.SIGNUP"
    action-text="회원가입"
    eyebrow="개발 문서 작업 공간"
    title="다시 이어서<br />프로젝트 문서를 정리하세요"
    description="요구사항, API 명세, ERD, 회의록을 프로젝트 단위로 모아두고 필요한 문서를 빠르게 찾아볼 수 있습니다."
    :points="['프로젝트별 문서 관리', '템플릿 기반 문서 작성', '팀원과 함께 보는 작업 흐름']"
  >
    <section class="auth-card" aria-labelledby="login-title">
      <div class="auth-card__header">
        <h2 id="login-title" class="auth-card__title">로그인</h2>
        <p class="auth-card__subtitle">가입한 아이디와 비밀번호를 입력해 주세요.</p>
      </div>

      <form class="auth-form" @submit.prevent="handleSubmit">
        <label class="field">
          <span class="field__label">아이디</span>
          <input
            v-model.trim="form.userId"
            class="field__input"
            type="text"
            autocomplete="username"
            placeholder="devnotion"
            required
          />
        </label>

        <label class="field">
          <span class="field__label">비밀번호</span>
          <input
            v-model="form.password"
            class="field__input"
            type="password"
            autocomplete="current-password"
            placeholder="비밀번호"
            required
          />
        </label>

        <p v-if="authStore.message" class="auth-message" :class="{ 'auth-message--error': authStore.isError }">
          {{ authStore.message }}
        </p>

        <button class="auth-submit" type="submit" :disabled="authStore.isSubmitting">
          {{ authStore.isSubmitting ? '확인 중...' : '로그인' }}
        </button>
      </form>

      <p class="auth-card__footer">
        아직 계정이 없다면 <RouterLink :to="ROUTES.SIGNUP">회원가입</RouterLink>
      </p>
    </section>
  </AuthLayout>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import AuthLayout from '../components/AuthLayout.vue'
import { useAuthStore } from '../../../stores/authStore'
import { ROUTES } from '../../../constants/routes'
import '../../../assets/styles/auth.css'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  userId: '',
  password: ''
})

const handleSubmit = async () => {
  const isSuccess = await authStore.login(form)

  if (isSuccess) {
    setTimeout(() => {
      router.push(ROUTES.HOME)
    }, 500)
  }
}
</script>
