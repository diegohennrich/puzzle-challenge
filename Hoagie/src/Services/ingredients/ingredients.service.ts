import { AxiosInstance } from 'axios'
import { Result } from '../../Shared/Protocol/protocol-result'
import { IListIngredientsResponse } from './ingredients.interface'


export class IngredientsService {
  constructor (private readonly service: AxiosInstance) {}

  public getIngredients = async (page: string): Promise<Result<IListIngredientsResponse>> => {
    try {
      const result = await this.service.get(`/ingredients`, { params: { page } })
      return Result.ok(result.data)
    } catch (error: any) {
      throw error?.response?.data || error  
    }
  }


}
