import axios from 'axios'

const getBaseURL = (): string => {
  return import.meta.env.VITE_API_BASE_URL
}

export const axiosInstance = axios.create({
  baseURL: getBaseURL(),
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export { getBaseURL }
