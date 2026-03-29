import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler
} from '@angular/common/http';
import { AuthService } from '../services/auth-service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {

    const token = this.authService.getToken();
    
    console.log('AuthInterceptor - Token:', token);
    console.log('AuthInterceptor - URL:', req.url);

    if (token) {
      const cloned = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      
      console.log('AuthInterceptor - Headers added:', cloned.headers);
      return next.handle(cloned);
    }

    console.warn('AuthInterceptor - No token found!');
    return next.handle(req);
  }
}