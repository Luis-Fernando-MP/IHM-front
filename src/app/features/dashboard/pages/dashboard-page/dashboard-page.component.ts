import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { DashboardStatCardComponent } from '../../components/dashboard-stat-card/dashboard-stat-card.component';
import { DashboardToolbarComponent } from '../../components/dashboard-toolbar/dashboard-toolbar.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, DashboardStatCardComponent, DashboardToolbarComponent],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss'
})
export class DashboardPageComponent {
  protected readonly stats: Array<{
    title: string;
    value: string;
    tone: 'teal' | 'blue' | 'amber';
  }> = [
    { title: 'Incidencias abiertas', value: '12', tone: 'teal' },
    { title: 'En progreso', value: '7', tone: 'blue' },
    { title: 'Resueltas hoy', value: '5', tone: 'amber' }
  ];

  protected selectedMessage = 'Selecciona una accion para comenzar.';

  protected handleQuickAction(action: string): void {
    this.selectedMessage = `Accion seleccionada: ${action}`;
  }
}
