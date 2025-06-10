import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LogoComponent } from '../../../core/components/logo/logo.component';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, LogoComponent],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  private authService: AuthService;
  private router: Router;

  constructor() {
    this.authService = inject(AuthService);
    this.router = inject(Router);
  }

  registerForm = new FormGroup({
    userName: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl(''),
    passwordConfirmation: new FormControl(''),
  });

  onFormSubmit() {
    const formData = this.registerForm.value;

    if (formData.email && formData.password && formData.passwordConfirmation) {
      this.authService
        .register(
          formData.userName ?? '',
          formData.email,
          formData.password,
          formData.passwordConfirmation,
        )
        .subscribe({
          next: () => {
            this.router.navigate(['/']);
          },
          error: (err) => {
            alert("L'inscription a échoué");
            console.error(err);
          },
        });
    }
  }
}
