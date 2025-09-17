import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {

  constructor(private readonly authService: AuthService){}

  isAutenticated(){
    return this.authService.isAutenticated();
  }

  logout(){
    this.authService.logout()
  }
  
}
