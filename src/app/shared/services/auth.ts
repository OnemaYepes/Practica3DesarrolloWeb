import { Injectable } from '@angular/core';
import { User } from '../interfaces/user';
import { Login } from '../../features/pages/login/login';
import { LoginResponse, SignUpResponse } from '../interfaces/login-response';
import { SignUp } from '../../features/pages/sign-up/sign-up';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  login(user:User):LoginResponse {

    let userString =localStorage.getItem(user.username)

    if(userString && user.password === JSON.parse(userString)['password']){
      return {success:true, redirectTo:'home'};
    } else {
      return {success:false};
    }

  }

  validatePasswords(user:User):boolean {
    return user.password === user.rePassword;
  }

  signUp(user:User):SignUpResponse {

    if (localStorage.getItem(user.username)) {
      return { success: false, message: 'El usuario ya existe' };
    }

    localStorage.setItem(user.username, JSON.stringify(user));
    return { success: true, redirectTo: 'home' };
  }
}
