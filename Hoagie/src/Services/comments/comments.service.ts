import { AxiosInstance } from 'axios'
import { Result } from '../../Shared/Protocol/protocol-result'
import { ICreateCommentPayload } from './comments.interface'


export class CommentsService {
  constructor (private readonly service: AxiosInstance) {}

  public addComment = async (data: ICreateCommentPayload): Promise<Result<void>> => {
    try {
      const result = await this.service.post(`/comments`, data)

      return Result.ok(result.data)
    } catch (error: any) {
      throw error?.response?.data || error
    }
  }



}
