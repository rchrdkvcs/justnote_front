import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HttpClient } from '@angular/common/http';
import { LogoComponent } from '../../../core/components/logo/logo.component';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, LogoComponent],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private authService: AuthService;
  private router: Router;

  constructor(private http: HttpClient) {
    this.authService = inject(AuthService);
    this.router = inject(Router);
  }

  loginForm = new FormGroup({
    email: new FormControl(''),
    password: new FormControl(''),
  });

  onFormSubmit() {
    const formData = this.loginForm.value;

    if (formData.email && formData.password) {
      this.authService.login(formData.email, formData.password).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: () => {
          alert('La connexion a échoué');
        },
      });
    }
  }

  onDiscordLogin() {
    this.http
      .get<{ url: string }>('http://localhost:3333/auth/discord')
      .subscribe((response) => {
        window.location.href = response.url;
      });
  }
}
