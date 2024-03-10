import { Component, OnInit } from '@angular/core';
import { UserDTO } from '../../models/user.dto';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  user:UserDTO;

  constructor () {     this.user=new UserDTO("","")   }

  ngOnInit(): void { }

  checkLogin(): void {
    console.log('User email -->'+ this.user.email + ' User password-->' + this.user.password )
  }

}
