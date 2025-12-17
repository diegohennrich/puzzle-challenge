import { AxiosInstance } from 'axios'
import { Result } from '../../Shared/Protocol/protocol-result'
import { ISignInPayload, ISignInResponse, ISignUpPayload, ISignUpResponse } from './auth.interface'


export class AuthService {
  constructor (private readonly service: AxiosInstance) {}

  public signUp = async (data: ISignUpPayload): Promise<Result<ISignUpResponse>> => {
    try {
      const result = await this.service.post(`/users`, data)

      return Result.ok(result.data)
    } catch (error: any) {
      throw error?.response?.data || error
    }
  }

  public login = async (data: ISignInPayload): Promise<Result<ISignInResponse>> => {
    try {
      const result = await this.service.post(`/users/login`, data)

      return Result.ok(result.data)
    } catch (error: any) {
      throw error?.response?.data || error
    }
  }

}
