import { IListIngredientsResponse } from '../../Services/ingredients/ingredients.interface'
import { IngredientsService } from '../../Services/ingredients/ingredients.service'
import { Result } from '../../Shared/Protocol/protocol-result'
import { IUsecase } from '../../Shared/Protocol/protocol-usecase'

export class IngredientsListUseCase
  implements IUsecase<string, IListIngredientsResponse> {
  constructor (private readonly repository: IngredientsService) {}

  public async handle (page: string): Promise<Result<IListIngredientsResponse>> {
    // eslint-disable-next-line no-useless-catch
    try {
        const response = await this.repository.getIngredients(page)

        if(response.isFailure) {
          return Result.fail(new Error('Error trying to get ingredients'))
        }

        const result = response.getValue()

        if(result === null) {
          return Result.fail(new Error('Error trying to get ingredients'))
        }
  
  
        return Result.ok(result)

    } catch (error: any) {
      return Result.fail(error)
    }
  }

  
}
