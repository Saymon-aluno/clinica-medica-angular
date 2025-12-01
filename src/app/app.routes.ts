import { Routes } from '@angular/router';
import { Home } from './public/home/home';
import { AdminLayoutComponent } from './admin/admin-layout/admin-layout';
import { DashboardComponent} from './admin/dashboard/dashboard';
import { PacientesComponent } from './admin/pacientes/pacientes';
import { MedicosComponent } from './admin/medicos/medicos';
import { ConsultasComponent } from './admin/consultas/consultas';
import { LoginComponent } from './login/login';
import { ConfiguracoesComponent } from './admin/configuracoes/configuracoes';

export const routes: Routes = [
    { path: '', component: Home },
    
    // 2. ROTA NOVA:
    { path: 'login', component: LoginComponent },

    {
        path: 'admin',
        component: AdminLayoutComponent,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: DashboardComponent },
            { path: 'pacientes', component: PacientesComponent },
            { path: 'medicos', component: MedicosComponent },
            { path: 'consultas', component: ConsultasComponent },
            { path: 'configuracoes', component: ConfiguracoesComponent }
        ]
    }
];