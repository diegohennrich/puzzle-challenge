import { AxiosInstance } from 'axios'
import { Result } from '../../Shared/Protocol/protocol-result'
import { IListHogiesResponse, IHogie } from './hoagies.interface'


export class HoagiesService {
  constructor (private readonly service: AxiosInstance) {}

  public createHogie = async (form: FormData): Promise<Result<void>> => {
    try {
      const result = await this.service.post(`/hoagies`, form, {
        transformRequest: [(data) => data],
      })

      return Result.ok(result.data)
    } catch (error: any) {
      throw error?.response?.data || error
    }
  }

  public list = async (page: string): Promise<Result<IListHogiesResponse>> => {
    try {
      const result = await this.service.get(`/hoagies`, { params: { page } })

      return Result.ok(result.data)
    } catch (error: any) {
      throw error?.response?.data || error
    }
  }

  public listCommunity = async (page: string): Promise<Result<IListHogiesResponse>> => {
    try {
      const result = await this.service.get(`/community/hoagies`, { params: { page } })

      return Result.ok(result.data)
    } catch (error: any) {
      throw error?.response?.data || error
    }
  }

  public getById = async (id: string): Promise<Result<IHogie>> => {
    try {
      const result = await this.service.get(`/hoagies/${id}`)

      return Result.ok(result.data)
    } catch (error: any) {
      throw error?.response?.data || error
    }
  }

  

}
