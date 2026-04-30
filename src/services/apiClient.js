const BASE_URL = 'http://localhost:8080/api'

const createUrl = (path) => {
  return `${BASE_URL}${path}`
}

export const apiClient = {
  async get(path) {
    const response = await fetch(createUrl(path))

    if (!response.ok) {
      throw response
    }

    return response.json()
  },

  async post(path, body) {
    const response = await fetch(createUrl(path), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    })

    if (!response.ok) {
      throw response
    }

    return response.json()
  }
}
