import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { AuthStateService } from '../../core/services/auth-state.service';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app-shell.component.html',
  styleUrl: './app-shell.component.scss'
})
export class AppShellComponent {
  private readonly authStateService = inject(AuthStateService);
  private readonly router = inject(Router);

  protected readonly currentUser = this.authStateService.currentUser;
  protected readonly fullName = computed(() => {
    const user = this.currentUser();
    const firstName = user?.nombre ?? '';
    const lastName = user?.apellido ?? '';
    const value = `${firstName} ${lastName}`.trim();
    return value || user?.email || 'Usuario';
  });

  protected logout(): void {
    this.authStateService.clearSession();
    void this.router.navigateByUrl('/login');
  }
}
