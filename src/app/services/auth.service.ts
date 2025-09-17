import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { users } from '../data/users';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private router: Router) { }

  login(userEmail: string, password: string){
    const token = "Un token";
    const isValid = users.some(user => user.email === userEmail && user.password === password);

    if(isValid){
      localStorage.setItem('token', token);
      this.router.navigate(['/proyectos']);
    } else {
      throw new Error("Usuario no existe")
    }
  }

  logout(){
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  isAutenticated(): boolean{
    return !!localStorage.getItem('token');
  }

}
