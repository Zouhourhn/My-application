import { HttpEvent, HttpHandlerFn, HttpHeaders, HttpRequest } from "@angular/common/http";
import { AuthService } from "../services/auth.service";
import { Observable } from "rxjs";
import { inject } from "@angular/core";

export function jwtInterceptor(
  req: HttpRequest<unknown>, 
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  const _auth = inject(AuthService);
  const token = _auth.getAuthUser()?.token;

  let headers = req.headers || new HttpHeaders();

  if (token) {
    headers = headers.set('Authorization', `Bearer ${token}`);
  }

  const clone = req.clone({ headers });
  return next(clone);
}