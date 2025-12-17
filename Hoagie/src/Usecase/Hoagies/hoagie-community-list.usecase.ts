import { IListHogiesResponse } from '../../Services/hoagies/hoagies.interface'
import { HoagiesService } from '../../Services/hoagies/hoagies.service'
import { Result } from '../../Shared/Protocol/protocol-result'
import { IUsecase } from '../../Shared/Protocol/protocol-usecase'

export class HoagieCommunityListUseCase
  implements IUsecase<string, IListHogiesResponse> {
  constructor (private readonly repository: HoagiesService) {}

  public async handle (page: string): Promise<Result<IListHogiesResponse>> {
    // eslint-disable-next-line no-useless-catch
    try {
        const response = await this.repository.listCommunity(page)

        if(response.isFailure) {
          return Result.fail(new Error('Error trying to get hogies'))
        }

        const result = response.getValue()

        if(result === null) {
          return Result.fail(new Error('Error trying to get hogies'))
        }
  
  
        return Result.ok(result)

    } catch (error: any) {
      return Result.fail(error)
    }
  }

  
}
