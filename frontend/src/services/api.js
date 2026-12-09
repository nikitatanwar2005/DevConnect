import axios from 'axios'

const TOKEN_STORAGE_KEY = 'devconnect.authToken'
const USER_ROLE_STORAGE_KEY = 'devconnect.userRole'
export const AUTH_CHANGE_EVENT = 'devconnect:auth-change'

function notifyAuthChange(user = null) {
  window.dispatchEvent(new CustomEvent(AUTH_CHANGE_EVENT, { detail: { user } }))
}

export function hasAuthToken() {
  return Boolean(window.localStorage.getItem(TOKEN_STORAGE_KEY))
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((request) => {
  const token = window.localStorage.getItem(TOKEN_STORAGE_KEY)

  if (token) {
    request.headers.Authorization = `Bearer ${token}`
  }

  return request
})

export function getApiErrorMessage(error, fallback = 'The request could not be completed.') {
  if (axios.isAxiosError(error)) {
    const serverMessage = error.response?.data?.message
    if (serverMessage) {
      const validationErrors = error.response?.data?.errors
      if (Array.isArray(validationErrors) && validationErrors.length > 0) {
        const details = validationErrors
          .map(({ field, message }) => field && message ? `${field}: ${message}` : message)
          .filter(Boolean)
          .join(' ')
        return details ? `${serverMessage} ${details}` : serverMessage
      }

      return serverMessage
    }

    if (error.request) {
      return 'Could not reach the DevConnect API. Check that the backend is running and VITE_API_BASE_URL is configured correctly.'
    }
  }

  return error instanceof Error ? error.message : fallback
}

export const authApi = {
  async register(credentials) {
    const { data } = await api.post('/auth/register', credentials)
    return data
  },

  async login(credentials) {
    const { data } = await api.post('/auth/login', credentials)
    window.localStorage.setItem(TOKEN_STORAGE_KEY, data.token)
    window.localStorage.removeItem(USER_ROLE_STORAGE_KEY)
    notifyAuthChange(data.user)
    return data
  },

  logout() {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY)
    window.localStorage.removeItem(USER_ROLE_STORAGE_KEY)
    notifyAuthChange()
  },
}

export const profileApi = {
  async getCurrent() {
    const { data } = await api.get('/users/me')
    return data.user
  },

  async updateCurrent(updates) {
    const { data } = await api.patch('/users/me', updates)
    return data.user
  },
}

export const projectApi = {
  async list() {
    const { data } = await api.get('/projects')
    return data.projects
  },

  async get(id) {
    const { data } = await api.get(`/projects/${id}`)
    return data.project
  },

  async create(project) {
    const { data } = await api.post('/projects', project)
    return data.project
  },

  async update(id, updates) {
    const { data } = await api.patch(`/projects/${id}`, updates)
    return data.project
  },

  async remove(id) {
    const { data } = await api.delete(`/projects/${id}`)
    return data
  },
}

export const skillApi = {
  async list() {
    const { data } = await api.get('/skills')
    return data.skills
  },

  async create(skill) {
    const { data } = await api.post('/skills', skill)
    return data.skill
  },

  async update(id, updates) {
    const { data } = await api.patch(`/skills/${id}`, updates)
    return data.skill
  },

  async remove(id) {
    const { data } = await api.delete(`/skills/${id}`)
    return data
  },
}

export const contactApi = {
  async submit(message) {
    const { data } = await api.post('/contact', message)
    return data
  },
}

export const adminApi = {
  async getStats() {
    const { data } = await api.get('/admin/stats')
    return data
  },

  async listProjects() {
    const { data } = await api.get('/admin/projects')
    return data.projects
  },

  async listSkills() {
    const { data } = await api.get('/admin/skills')
    return data.skills
  },

  async listMessages(params) {
    const { data } = await api.get('/admin/messages', { params })
    return data
  },

  async updateMessageStatus(id, status) {
    const { data } = await api.patch(`/admin/messages/${id}`, { status })
    return data.message
  },

  async deleteMessage(id) {
    const { data } = await api.delete(`/admin/messages/${id}`)
    return data
  },
}

export default api
