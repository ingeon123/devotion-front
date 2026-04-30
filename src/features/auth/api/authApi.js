import { apiClient } from '../../../services/apiClient'

const USER_API_PATH = '/v1/users'

export const authApi = {
  getUsers() {
    return apiClient.get(USER_API_PATH)
  },

  createUser(payload) {
    return apiClient.post(USER_API_PATH, payload)
  }
}
