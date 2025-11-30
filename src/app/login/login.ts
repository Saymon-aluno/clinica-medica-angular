import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], // Importante para o formulário funcionar
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  email = '';
  senha = '';
  erro = false;

  constructor(private router: Router) {}

  logar() {
    // Simulação simples: Aceita admin/admin123
    if (this.email === 'admin@clinica.com' && this.senha === 'admin123') {
      this.router.navigate(['/admin/dashboard']); // Manda para o Dashboard
    } else {
      this.erro = true; // Mostra mensagem de erro
    }
  }
}