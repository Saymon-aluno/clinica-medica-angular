import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div id="wrapper">
        <div id="sidebar-wrapper">
            <div class="sidebar-heading">
                 <i class="bi bi-crosshair text-info me-2"></i> Med Clinical
            </div>
            <div class="list-group list-group-flush">
                
                <a routerLink="/admin/dashboard" routerLinkActive="active" class="list-group-item">
                    <i class="bi bi-speedometer2 me-2"></i> Dashboard
                </a>
                
                <a routerLink="/admin/pacientes" routerLinkActive="active" class="list-group-item">
                    <i class="bi bi-people me-2"></i> Pacientes
                </a>

                <a routerLink="/admin/medicos" routerLinkActive="active" class="list-group-item">
                    <i class="bi bi-person-badge me-2"></i> Médicos
                </a>

                <a routerLink="/admin/consultas" routerLinkActive="active" class="list-group-item">
                    <i class="bi bi-calendar-check me-2"></i> Consultas
                </a>
                <a routerLink="/admin/configuracoes" routerLinkActive="active" class="list-group-item">
                    <i class="bi bi-gear me-2"></i> Configurações
                </a>

            </div>
            
            <div class="mt-auto p-3 fixed-bottom" style="width: 250px;">
                <a routerLink="/" class="btn btn-outline-light w-100">
                    <i class="bi bi-box-arrow-left me-2"></i> Sair
                </a>
            </div>
        </div>
        
        <div id="page-content-wrapper">
            <router-outlet></router-outlet>
        </div>
    </div>
  `,
  styles: [`
    #wrapper { display: flex; width: 100%; min-height: 100vh; background-color: white; }
    #sidebar-wrapper { min-height: 100vh; width: 250px; background-color: #212529; position: fixed; display: flex; flex-direction: column; z-index: 1000; }
    #page-content-wrapper { width: 100%; margin-left: 250px; padding: 20px; background-color: #f8f9fa; }
    .sidebar-heading { padding: 20px; font-size: 1.2rem; color: white; border-bottom: 1px solid #444; }
    .list-group-item { background: transparent; border: none; color: #ccc; padding: 15px 20px; text-decoration: none; display: block; }
    .list-group-item:hover { background-color: rgba(255,255,255,0.1); color: white; cursor: pointer; }
    .list-group-item.active { background-color: #0d6efd; color: white; }
    @media (max-width: 768px) { #sidebar-wrapper { display: none; } #page-content-wrapper { margin-left: 0; } }
  `]
})
export class AdminLayoutComponent {}