import { HoagiesService } from '../../Services/hoagies/hoagies.service'
import { Result } from '../../Shared/Protocol/protocol-result'
import { IUsecase } from '../../Shared/Protocol/protocol-usecase'

export class HoagieCreateUseCase
  implements IUsecase<FormData, void> {
  constructor (private readonly repository: HoagiesService) {}

  public async handle (form: FormData): Promise<Result<void>> {
    // eslint-disable-next-line no-useless-catch
    try {
        const response = await this.repository.createHogie(form)

        if (response.isFailure) {
          return Result.fail(new Error('Error trying to create hogie'))
        }

        return Result.ok()

    } catch (error: any) {
      return Result.fail(error)
    }
  }

  
}
