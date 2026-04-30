export const getLocalDateTime = () => {
  return new Date().toISOString().slice(0, 19)
}
