export const handleApiError = (error, fallbackMessage) => {
  if (error instanceof Response) {
    return fallbackMessage
  }

  return error?.message || fallbackMessage
}
