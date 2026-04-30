const AUTH_USER_KEY = 'devNotionUser'

export const saveAuthUser = (user) => {
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user))
}

export const getAuthUser = () => {
  const savedUser = localStorage.getItem(AUTH_USER_KEY)
  return savedUser ? JSON.parse(savedUser) : null
}

export const removeAuthUser = () => {
  localStorage.removeItem(AUTH_USER_KEY)
}
