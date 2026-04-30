import { defineStore } from 'pinia'
import { authService } from '../services/authService'
import { AUTH_MESSAGES } from '../constants/messages'
import { getAuthUser } from '../utils/storage'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: getAuthUser(),
    isSubmitting: false,
    message: '',
    isError: false
  }),

  actions: {
    clearMessage() {
      this.message = ''
      this.isError = false
    },

    async login(credentials) {
      this.isSubmitting = true
      this.clearMessage()

      try {
        this.user = await authService.login(credentials)
        this.message = AUTH_MESSAGES.LOGIN_SUCCESS
        return true
      } catch (error) {
        this.isError = true
        this.message = error.message || AUTH_MESSAGES.LOGIN_ERROR
        return false
      } finally {
        this.isSubmitting = false
      }
    },

    async signup(form) {
      this.isSubmitting = true
      this.clearMessage()

      try {
        await authService.signup(form)
        this.message = AUTH_MESSAGES.SIGNUP_SUCCESS
        return true
      } catch (error) {
        this.isError = true
        this.message = error.message || AUTH_MESSAGES.SIGNUP_ERROR
        return false
      } finally {
        this.isSubmitting = false
      }
    },

    logout() {
      authService.logout()
      this.user = null
    }
  }
})
