import { ISignUpPayload, ISignUpResponse } from '../../Services/auth/auth.interface'
import { AuthService } from '../../Services/auth/auth.service'
import { Result } from '../../Shared/Protocol/protocol-result'
import { IUsecase } from '../../Shared/Protocol/protocol-usecase'

export class UserSignUpUseCase
  implements IUsecase<ISignUpPayload, ISignUpResponse> {
  constructor (private readonly repository: AuthService) {}

  public async handle (data: ISignUpPayload): Promise<Result<ISignUpResponse>> {
    // eslint-disable-next-line no-useless-catch
    try {
        const response = await this.repository.signUp(data)

        if (response.isFailure) {
          return Result.fail(new Error('Error trying to sign up'))
        }
        
        const result = response.getValue()
  
        if(result === null) {
          return Result.fail(new Error('Error trying to sign up'))
        }
  
  
        return Result.ok(result)

    } catch (error: any) {
      return Result.fail(error)
    }
  }

  
}
