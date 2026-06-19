import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';

import { AuthStateService } from '../../../../core/services/auth-state.service';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authApiService = inject(AuthApiService);
  private readonly authStateService = inject(AuthStateService);
  private readonly router = inject(Router);

  protected readonly isSubmitting = signal(false);
  protected readonly serverError = signal('');

  protected readonly loginForm = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  protected submit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.serverError.set('');
    this.isSubmitting.set(true);

    this.authApiService
      .login(this.loginForm.getRawValue())
      .pipe(finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        next: (response) => {
          const token = response.token ?? response.accessToken ?? response.jwt;
          if (!token) {
            this.serverError.set('El backend no devolvio un token utilizable.');
            return;
          }

          this.authStateService.setSession(token, {
            id: response.usuario?.id,
            nombre: response.usuario?.nombre,
            apellido: response.usuario?.apellido,
            email: response.usuario?.email,
            roles: response.usuario?.roles ?? response.roles ?? response.usuario?.rol ?? response.rol ?? []
          });

          void this.router.navigateByUrl('/dashboard');
        },
        error: (error) => {
          const message =
            error?.error?.message ??
            'No fue posible iniciar sesion. Revisa la URL del backend y el endpoint de login.';

          this.serverError.set(message);
        }
      });
  }

  protected hasFieldError(fieldName: 'email' | 'password'): boolean {
    const field = this.loginForm.controls[fieldName];
    return field.invalid && (field.dirty || field.touched);
  }
}
