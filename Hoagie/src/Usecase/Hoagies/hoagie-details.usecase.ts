import { IHogie } from '../../Services/hoagies/hoagies.interface'
import { HoagiesService } from '../../Services/hoagies/hoagies.service'
import { Result } from '../../Shared/Protocol/protocol-result'
import { IUsecase } from '../../Shared/Protocol/protocol-usecase'

export class HoagieDetailsUseCase
  implements IUsecase<string, IHogie> {
  constructor (private readonly repository: HoagiesService) {}

  public async handle (id: string): Promise<Result<IHogie>> {
    // eslint-disable-next-line no-useless-catch
    try {
        const response = await this.repository.getById(id)

        if (response.isFailure) {
          return Result.fail(new Error('Error trying to get hogie details'))
        }

        const result = response.getValue()

        if (result === null) {
          return Result.fail(new Error('Error trying to get hogie details'))
        }

        return Result.ok(result)

    } catch (error: any) {
      return Result.fail(error)
    }
  }

  
}
