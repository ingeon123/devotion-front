<template>
  <AuthLayout
    :action-to="ROUTES.LOGIN"
    action-text="로그인"
    eyebrow="새 작업 공간 만들기"
    title="개발 산출물을<br />한 곳에서 관리해 보세요"
    description="계정을 만들면 프로젝트 문서와 템플릿을 연결해서 팀이 같은 기준으로 작업할 수 있습니다."
    :points="['요구사항 정의서 템플릿', 'API 명세와 ERD 문서', '프로젝트 구성원 관리']"
  >
    <section class="auth-card" aria-labelledby="signup-title">
      <div class="auth-card__header">
        <h2 id="signup-title" class="auth-card__title">회원가입</h2>
        <p class="auth-card__subtitle">Dev Notion에서 사용할 기본 정보를 입력해 주세요.</p>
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
          <span class="field__label">닉네임</span>
          <input
            v-model.trim="form.nickName"
            class="field__input"
            type="text"
            autocomplete="nickname"
            placeholder="성주"
            required
          />
        </label>

        <label class="field">
          <span class="field__label">이메일</span>
          <input
            v-model.trim="form.email"
            class="field__input"
            type="email"
            autocomplete="email"
            placeholder="hello@devnotion.com"
            required
          />
        </label>

        <label class="field">
          <span class="field__label">비밀번호</span>
          <input
            v-model="form.password"
            class="field__input"
            type="password"
            autocomplete="new-password"
            placeholder="8자 이상"
            minlength="8"
            required
          />
        </label>

        <p v-if="authStore.message" class="auth-message" :class="{ 'auth-message--error': authStore.isError }">
          {{ authStore.message }}
        </p>

        <button class="auth-submit" type="submit" :disabled="authStore.isSubmitting">
          {{ authStore.isSubmitting ? '가입 중...' : '계정 만들기' }}
        </button>
      </form>

      <p class="auth-card__footer">
        이미 계정이 있다면 <RouterLink :to="ROUTES.LOGIN">로그인</RouterLink>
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
  nickName: '',
  email: '',
  password: ''
})

const handleSubmit = async () => {
  const isSuccess = await authStore.signup(form)

  if (isSuccess) {
    setTimeout(() => {
      router.push(ROUTES.LOGIN)
    }, 700)
  }
}
</script>
