export const isLoginMatched = (user, credentials) => {
  return user.userId === credentials.userId && user.password === credentials.password
}
