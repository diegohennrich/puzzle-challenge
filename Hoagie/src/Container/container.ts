import api from '../Services/api'
import { AuthService } from '../Services/auth/auth.service'
import { HoagiesService } from '../Services/hoagies/hoagies.service'
import { UserLoginUseCase } from '../Usecase/Auth/user-login.usecase'
import { UserSignUpUseCase } from '../Usecase/Auth/user-sign-up.usecase'
import { HoagieCreateUseCase } from '../Usecase/Hoagies/hoagie-create.usecase'
import { IngredientsService } from '../Services/ingredients/ingredients.service'
import { IngredientsListUseCase } from '../Usecase/Ingredients/ingredient-list.usecase'
import { HoagiesListUseCase } from '../Usecase/Hoagies/hoagie-list.usecase'
import { HoagieDetailsUseCase } from '../Usecase/Hoagies/hoagie-details.usecase'
import { CommentsService } from '../Services/comments/comments.service'
import { CommentCreateUseCase } from '../Usecase/Comments/comment-create.usecase'
import { HoagieCommunityListUseCase } from '../Usecase/Hoagies/hoagie-community-list.usecase'

class Container { 
  private static instance: Container
  private _authService?: AuthService
  private _userLoginUseCase?: UserLoginUseCase
  private _userSignUpUseCase?: UserSignUpUseCase
  private _hoagieCreateUseCase?: HoagieCreateUseCase
  private _hoagiesService?: HoagiesService
  private _ingredientsService?: IngredientsService
  private _ingredientsListUseCase?: IngredientsListUseCase
  private _hoagiesListUseCase?: HoagiesListUseCase
  private _hogieDetailsUseCase?: HoagieDetailsUseCase 
  private _commentsService?: CommentsService
  private _commentCreateUseCase?: CommentCreateUseCase
  private _hoagieCommunityListUseCase?: HoagieCommunityListUseCase
  private constructor() {}

  public static getInstance(): Container {
    if (!Container.instance) {
      Container.instance = new Container()
    }
    return Container.instance
  }


  public get authService(): AuthService {
    if (!this._authService) {
      this._authService = new AuthService(api)
    }
    return this._authService
  }


  public get userLoginUseCase(): UserLoginUseCase {
    if (!this._userLoginUseCase) {
      this._userLoginUseCase = new UserLoginUseCase(this.authService)
    }
    return this._userLoginUseCase
  }

  public get userSignUpUseCase(): UserSignUpUseCase {
    if (!this._userSignUpUseCase) {
      this._userSignUpUseCase = new UserSignUpUseCase(this.authService)
    }
    return this._userSignUpUseCase
  }

  public get hoagieCreateUseCase(): HoagieCreateUseCase {
    if (!this._hoagieCreateUseCase) {
      this._hoagieCreateUseCase = new HoagieCreateUseCase(this.hoagiesService)
    }
    return this._hoagieCreateUseCase
  }

  public get hoagiesService(): HoagiesService {
    if (!this._hoagiesService) {
      this._hoagiesService = new HoagiesService(api)
    }
    return this._hoagiesService
  }

  public get ingredientsService(): IngredientsService {
    if (!this._ingredientsService) {
      this._ingredientsService = new IngredientsService(api)
    }
    return this._ingredientsService
  }

  public get ingredientsListUseCase(): IngredientsListUseCase {
    if (!this._ingredientsListUseCase) {
      this._ingredientsListUseCase = new IngredientsListUseCase(this.ingredientsService)
    }
    return this._ingredientsListUseCase
  }

  public get hoagiesListUseCase(): HoagiesListUseCase {
    if (!this._hoagiesListUseCase) {
      this._hoagiesListUseCase = new HoagiesListUseCase(this.hoagiesService)
    }
    return this._hoagiesListUseCase
  }

  public get hogieDetailsUseCase(): HoagieDetailsUseCase {
    if (!this._hogieDetailsUseCase) {
      this._hogieDetailsUseCase = new HoagieDetailsUseCase(this.hoagiesService)
    }
    return this._hogieDetailsUseCase
  }

  public get commentsService(): CommentsService {
    if (!this._commentsService) {
      this._commentsService = new CommentsService(api)
    }
    return this._commentsService
  }

  public get commentCreateUseCase(): CommentCreateUseCase {
    if (!this._commentCreateUseCase) {
      this._commentCreateUseCase = new CommentCreateUseCase(this.commentsService)
    }
    return this._commentCreateUseCase
  }

  public get hoagieCommunityListUseCase(): HoagieCommunityListUseCase {
    if (!this._hoagieCommunityListUseCase) {
      this._hoagieCommunityListUseCase = new HoagieCommunityListUseCase(this.hoagiesService)
    }
    return this._hoagieCommunityListUseCase
  }
}


export const container = Container.getInstance()


export const userLoginUseCase = container.userLoginUseCase
export const userSignUpUseCase = container.userSignUpUseCase
export const authService = container.authService
export const hoagieCreateUseCase = container.hoagieCreateUseCase
export const hoagiesService = container.hoagiesService
export const ingredientsService = container.ingredientsService
export const ingredientsListUseCase = container.ingredientsListUseCase
export const hoagiesListUseCase = container.hoagiesListUseCase
export const hogieDetailsUseCase = container.hogieDetailsUseCase
export const commentsService = container.commentsService
export const commentCreateUseCase = container.commentCreateUseCase
export const hoagieCommunityListUseCase = container.hoagieCommunityListUseCase