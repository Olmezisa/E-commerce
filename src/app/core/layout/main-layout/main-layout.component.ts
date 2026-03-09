import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, HeaderComponent],
  template: `
    <div class="layout-container">
      <app-sidebar></app-sidebar>

      <div class="content-wrapper">
        <app-header></app-header>
        <main class="content-area">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .layout-container {
      display: flex;
      min-height: 100vh;
      background: var(--bg-color);
    }
    
    .content-wrapper {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden; /* Header and Sidebar scroll independently */
    }

    .content-area {
      flex: 1;
      overflow-y: auto;
      padding-bottom: 2rem;
    }
  `]
})
export class MainLayoutComponent {}
