/**
 * API Manager Usage Examples
 *
 * This file demonstrates how to use apiManagerWithAuth and apiManagerWithoutAuth
 * including various common use cases and error handling approaches
 */
import { apiManagerWithAuth, apiManagerWithoutAuth } from '@/apiService/apiManager'
import type {
  CreateUserRequestType,
  CreateUserResponseType,
  GetUserListResponseType,
} from '@/apiService/apiSchema/userAPISchema'

// ===============================
// Basic Usage Examples
// ===============================

// 1. GET request - no authentication required
export const getUserListExample = async () => {
  try {
    const result = await apiManagerWithoutAuth<GetUserListResponseType>('get', '/users')
    // Success - result is the actual data
    console.log('User list:', result.response)
    console.log('Response headers:', result.headers)
    return result.response
  } catch (error) {
    // Error - error is ApiErrorResponseType
    const apiError = error as import('@/apiService/apiManager/types').ApiErrorResponseType
    console.error('Failed to get user list:', apiError.errorMessage)
    return null
  }
}

// 2. GET request with parameters
export const getUserByIdExample = async (userId: number) => {
  try {
    const result = await apiManagerWithoutAuth<CreateUserResponseType>('get', `/users/${userId}`, {
      params: {
        include: 'groups',
        fields: 'id,name,email',
      },
    })
    return result.response
  } catch (error) {
    const apiError = error as import('@/apiService/apiManager/types').ApiErrorResponseType
    throw new Error(apiError.errorMessage)
  }
}

// 3. POST request - authentication required
export const createUserExample = async (userData: CreateUserRequestType) => {
  try {
    const result = await apiManagerWithAuth<CreateUserResponseType>('post', '/users', {
      params: userData,
    })
    console.log('User created successfully:', result.response)
    return result.response
  } catch (error) {
    const apiError = error as import('@/apiService/apiManager/types').ApiErrorResponseType
    console.error('Failed to create user:', apiError.errorMessage)
    return null
  }
}

// 4. PUT request to update data
export const updateUserExample = async (
  userId: number,
  userData: Partial<CreateUserRequestType>,
) => {
  try {
    const result = await apiManagerWithAuth<CreateUserResponseType>('put', `/users/${userId}`, {
      params: userData,
    })
    return result
  } catch (error) {
    throw error // Re-throw to let caller handle
  }
}

// 5. DELETE request
export const deleteUserExample = async (userId: number) => {
  try {
    await apiManagerWithAuth<null>('delete', `/users/${userId}`)
    console.log('User deleted successfully')
    return true
  } catch (error) {
    const apiError = error as import('@/apiService/apiManager/types').ApiErrorResponseType
    console.error('Failed to delete user:', apiError.errorMessage)
    return false
  }
}

// ===============================
// Error Handling Examples
// ===============================

// Custom Error Message Format:
// customErrorMessage supports status code mapping for precise error handling
//
// Format: Record<number, string>
// - Keys: HTTP status codes (400, 401, 403, 404, 409, 422, 500, etc.)
// - Values: Custom error messages for each status code
//
// Error Resolution Priority:
// 1. customErrorMessage[statusCode] - Status-specific custom message
// 2. API response message field - Backend provided error message
// 3. HTTP_STATUS_MESSAGES[statusCode] - Pre-defined status code messages
// 4. DEFAULT_ERROR_MESSAGE - Last resort generic message

// 1. Custom error message with status code mapping
export const createUserWithCustomErrorExample = async (userData: CreateUserRequestType) => {
  try {
    const result = await apiManagerWithAuth<CreateUserResponseType>('post', '/users', {
      params: userData,
      error: {
        customErrorMessage: {
          400: '請確認所有必填欄位都已正確填寫',
          401: '您的登入已過期，請重新登入後再試',
          403: '您沒有權限建立使用者',
          409: '此 email 已被使用，請使用其他 email',
          422: '輸入的使用者資料格式不正確',
          500: '伺服器繁忙，請稍後再試建立使用者',
        },
      },
    })
    return result
  } catch (error) {
    // Custom error message based on status code will be shown in alert
    throw error
  }
}

// 2. Disable default error handling (no alert shown)
export const createUserSilentExample = async (userData: CreateUserRequestType) => {
  try {
    const result = await apiManagerWithAuth<CreateUserResponseType>('post', '/users', {
      params: userData,
      error: {
        isUseDefaultErrorHandle: false,
      },
    })
    return result
  } catch (error) {
    // Handle errors manually, no automatic alert was shown
    const apiError = error as import('@/apiService/apiManager/types').ApiErrorResponseType
    console.log('Silent error handling:', apiError.errorMessage)
    // Can display custom error UI
    throw error
  }
}

// 3. Comprehensive error handling with status code specific messages
export const getUserWithFullErrorHandling = async (userId: number) => {
  try {
    const result = await apiManagerWithoutAuth<CreateUserResponseType>('get', `/users/${userId}`, {
      error: {
        isUseDefaultErrorHandle: false, // Disable automatic alert
        customErrorMessage: {
          404: '找不到指定的使用者',
          403: '您沒有權限查看此使用者',
          401: '請先登入再查看使用者資料',
          500: '系統暫時無法取得使用者資料',
        },
      },
    })

    // Success - result contains the data
    return { success: true, data: result.response }
  } catch (error) {
    // API error - error is ApiErrorResponseType
    const apiError = error as import('@/apiService/apiManager/types').ApiErrorResponseType

    return {
      success: false,
      error: apiError.errorMessage,
      statusCode: apiError.statusCode,
    }
  }
}

// ===============================
// Practical Application Examples
// ===============================

// User Management Service
export class UserService {
  static async getList() {
    return apiManagerWithoutAuth<GetUserListResponseType>('get', '/users')
  }

  static async getById(id: number) {
    return apiManagerWithoutAuth<CreateUserResponseType>('get', `/users/${id}`)
  }

  static async create(userData: CreateUserRequestType) {
    return apiManagerWithAuth<CreateUserResponseType>('post', '/users', {
      params: userData,
    })
  }

  static async update(id: number, userData: Partial<CreateUserRequestType>) {
    return apiManagerWithAuth<CreateUserResponseType>('put', `/users/${id}`, {
      params: userData,
    })
  }

  static async delete(id: number) {
    return apiManagerWithAuth<null>('delete', `/users/${id}`)
  }
}

// Example for use in Vue components
export const useUserManagement = () => {
  const getUserList = async () => {
    try {
      const result = await UserService.getList()
      return result.response
    } catch (error) {
      console.error('Failed to get user list:', error)
      return []
    }
  }

  const createUser = async (userData: CreateUserRequestType) => {
    try {
      await UserService.create(userData)
      // After success, can refetch list or update local state
      await getUserList()
      return true
    } catch (error) {
      console.error('Failed to create user:', error)
      return false
    }
  }

  return {
    getUserList,
    createUser,
  }
}
