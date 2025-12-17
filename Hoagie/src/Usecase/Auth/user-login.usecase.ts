import { ISignInPayload, ISignInResponse } from '../../Services/auth/auth.interface'
import { AuthService } from '../../Services/auth/auth.service'
import { Result } from '../../Shared/Protocol/protocol-result'
import { IUsecase } from '../../Shared/Protocol/protocol-usecase'

export class UserLoginUseCase
  implements IUsecase<ISignInPayload, ISignInResponse> {
  constructor (private readonly repository: AuthService) {}

  public async handle (data: ISignInPayload): Promise<Result<ISignInResponse>> {
    // eslint-disable-next-line no-useless-catch
    try {
        const response = await this.repository.login(data)

        if (response.isFailure) {
          return Result.fail(new Error('Error trying to login'))
        }
        
        const result = response.getValue()
  
        if(result === null) {
          return Result.fail(new Error('User not found'))
        }
  
  
        return Result.ok(result)

    } catch (error: any) {
      return Result.fail(error)
    }
  }

  
}
