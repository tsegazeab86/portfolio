import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
})

export function getErrorMessage(error) {
  if (axios.isCancel(error)) return null
  if (error.response?.data?.message) return error.response.data.message
  if (error.code === 'ECONNABORTED') return 'The server took too long to respond.'
  if (!error.response) return 'Cannot reach the server. Make sure the API is running.'
  return 'Something went wrong. Please try again.'
}

const unwrap = (res) => res.data.data

export const portfolioApi = {
  getProjects: (params, config) => api.get('/projects', { params, ...config }).then(unwrap),
  getProjectCategories: (config) => api.get('/projects/categories', config).then(unwrap),
  getProject: (slug, config) => api.get(`/projects/${encodeURIComponent(slug)}`, config).then(unwrap),
  getSkills: (config) => api.get('/skills', { params: { grouped: true }, ...config }).then(unwrap),
  getExperience: (config) => api.get('/experience', config).then(unwrap),
  getEducation: (config) => api.get('/education', config).then(unwrap),
  sendMessage: (payload) => api.post('/contact', payload).then((res) => res.data),
}

export default api
