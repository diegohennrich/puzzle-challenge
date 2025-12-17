import { ICreateCommentPayload } from '../../Services/comments/comments.interface'
import { CommentsService } from '../../Services/comments/comments.service'
import { Result } from '../../Shared/Protocol/protocol-result'
import { IUsecase } from '../../Shared/Protocol/protocol-usecase'

export class CommentCreateUseCase
  implements IUsecase<ICreateCommentPayload, void> {
  constructor (private readonly repository: CommentsService) {}

  public async handle (data: ICreateCommentPayload): Promise<Result<void>> {
    // eslint-disable-next-line no-useless-catch
    try {
        const response = await this.repository.addComment(data)

        if (response.isFailure) {
          return Result.fail(new Error('Error trying to create comment'))
        }

        return Result.ok()

    } catch (error: any) {
      return Result.fail(error)
    }
  }

  
}
