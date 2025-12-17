/* eslint-disable @typescript-eslint/prefer-nullish-coalescing */
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  timeout: 0
})

export const adminVersion = '1.0.1'

// api.interceptors.request.use(async (config) => {
//   try {
//     // const token = await AsyncStorage.getItem('token')
//     // if (token) {
//     //   config.headers.Authorization = `Bearer ${token}`
//     // }
//     config.headers.Authorization = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxM2RmMzQxYi00MGU2LTQzNmMtYTFmNi1lOGY5ZWZmOGFhYzciLCJuYW1lIjoiRGllZ28gSGVubnJpY2giLCJpYXQiOjE3NjI5MTg0MzV9.d33yPyka2ViQgDCm_w8FbXn3wHAezGx20cvb8NxeuT0`
//     return config
//   } catch (error) {
//     console.log("interceptor request error: ", error)
//     return config
//   }
// })

// Response interceptor to handle errors by name
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.data) {
      const errorData = error.response.data
      const errorName = errorData.name
      const errorMessage = errorData.message
      const statusCode = errorData.statusCode

      console.log('[API Error]', {
        name: errorName,
        message: errorMessage,
        statusCode: statusCode,
        path: errorData.path
      })

      // Handle specific error types by name
      // switch (errorName) {
        

      //   default:
      //     // Handle other errors
      //     console.error('API Error:', errorName, errorMessage)
      //     break
      // }

      // Attach the error name to the error object for easier handling in components
      error.errorName = errorName
      error.errorMessage = errorMessage
    }

    return Promise.reject(error)
  }
)

api.defaults.headers.common = {
  'Content-Type': 'application/json'
}

export default api
