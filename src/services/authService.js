import { authApi } from '../features/auth/api/authApi'
import { AUTH_MESSAGES } from '../constants/messages'
import { getLocalDateTime } from '../utils/date'
import { isLoginMatched } from '../utils/validator'
import { saveAuthUser, removeAuthUser } from '../utils/storage'
import { handleApiError } from './interceptors'

export const authService = {
  async login(credentials) {
    try {
      const users = await authApi.getUsers()
      const user = users.find((item) => isLoginMatched(item, credentials))

      if (!user) {
        throw new Error(AUTH_MESSAGES.LOGIN_FAILED)
      }

      saveAuthUser(user)
      return user
    } catch (error) {
      if (error.message === AUTH_MESSAGES.LOGIN_FAILED) {
        throw error
      }

      throw new Error(handleApiError(error, AUTH_MESSAGES.LOAD_USERS_ERROR))
    }
  },

  async signup(form) {
    try {
      return await authApi.createUser({
        userId: form.userId,
        nickName: form.nickName,
        email: form.email,
        password: form.password,
        profileImageUrl: '',
        status: 'ACTIVE',
        createdAt: getLocalDateTime()
      })
    } catch (error) {
      throw new Error(handleApiError(error, AUTH_MESSAGES.SIGNUP_REQUEST_ERROR))
    }
  },

  logout() {
    removeAuthUser()
  }
}
