import { Component, OnInit } from '@angular/core';
import { Chart, registerables } from 'chart.js'; // Importa a biblioteca

// Registra todos os componentes necessários do Chart.js
Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html', // Verifique o nome do arquivo
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  ngOnInit(): void {
    this.criarGraficoBarras();
    this.criarGraficoLinhas();
  }

  criarGraficoBarras() {
    const ctx = document.getElementById('graficoBarras') as HTMLCanvasElement;
    if (ctx) {
      new Chart(ctx, {
        type: 'bar', // Tipo: Barra
        data: {
          labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
          datasets: [{
            label: 'Consultas Realizadas',
            data: [65, 59, 80, 81, 56, 95], // Dados simulados
            backgroundColor: '#0d6efd', // Azul Bootstrap
            borderRadius: 5
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } } // Esconde a legenda para ficar clean
        }
      });
    }
  }

  criarGraficoLinhas() {
    const ctx = document.getElementById('graficoLinhas') as HTMLCanvasElement;
    if (ctx) {
      new Chart(ctx, {
        type: 'line', // Tipo: Linha
        data: {
          labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
          datasets: [{
            label: 'Novos Pacientes',
            data: [12, 19, 15, 25, 22, 30], // Dados simulados
            borderColor: '#198754', // Verde Bootstrap
            backgroundColor: 'rgba(25, 135, 84, 0.1)', // Verde transparente
            fill: true,
            tension: 0.4 // Deixa a linha curva (suave)
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } }
        }
      });
    }
  }
}