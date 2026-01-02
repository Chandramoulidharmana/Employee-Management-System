import { Component, inject } from '@angular/core';
import { Auth } from '../../services/auth';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [
    MatCardModule, 
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
   ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  authService = inject(Auth);
  fb = inject(FormBuilder);
  loginForm! : FormGroup
  router = inject(Router)
   ngOnInit(){
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
    if(this.authService.IsLoggedIn){
      this.router.navigateByUrl("/");
    }
   }

 onLogin(){
    this.authService
    .login(this.loginForm.value.email,this.loginForm.value.password)
    .subscribe((result) => {
      console.log(result);
      this.authService.saveToken(result);
      if(result.role == "Admin"){
        this.router.navigateByUrl("/");
      }else{
        this.router.navigateByUrl("/employee-dashboard");
      }
    });
  }
  
}
