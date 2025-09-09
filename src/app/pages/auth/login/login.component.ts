import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {

  fb = inject(FormBuilder);

public user: any = {};
  public token: any = '';


  loginForm: FormGroup;

  constructor(private _router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }




  onSubmit() {
    if (this.loginForm.valid) {
      console.log('Formulario:', this.loginForm.value);
      // Aquí puedes hacer la petición al backend
    } else {
      this.loginForm.markAllAsTouched();
    }
  }


}
