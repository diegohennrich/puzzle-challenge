import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface Response<T> {
  data: T;
  statusCode: number;
  message: string;
  timestamp: string;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    return next.handle().pipe(
      map(data => {
        // Se a resposta já tem um status de erro, não formata
        if (response.statusCode >= 400) {
          return data;
        }
        
        return {
          data,
          statusCode: response.statusCode,
          message: 'Operação realizada com sucesso',
          timestamp: new Date().toISOString(),
          path: request.url,
          method: request.method,
        };
      }),
      catchError(error => {
        // Deixa a exceção passar para o filtro de exceção global
        return throwError(() => error);
      }),
    );
  }
} 