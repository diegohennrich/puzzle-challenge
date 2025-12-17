import { Result } from './protocol-result'

export interface IUsecase<D, R> {
  handle: (data: D) => Promise<Result<R>>
}
