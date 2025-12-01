import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../data';
import { Consulta, Paciente, Medico } from '../types';

declare var bootstrap: any;

@Component({
  selector: 'app-consultas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './consultas.html',
  styleUrl: './consultas.css'
})
export class ConsultasComponent implements OnInit {

  // Listas de Dados
  listaConsultas: Consulta[] = [];
  consultasFiltradas: Consulta[] = [];
  
  // Listas para os Selects do Modal
  listaPacientes: Paciente[] = [];
  listaMedicos: Medico[] = [];

  // Controle de Filtro (Abas)
  filtroAtual: string = 'Todas';

  // Formulário
  consultaForm: Consulta = this.resetarFormulario();

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    // Carrega TUDO: Consultas, Pacientes e Médicos
    this.listaConsultas = this.dataService.getConsultas();
    this.listaPacientes = this.dataService.getPacientes();
    this.listaMedicos = this.dataService.getMedicos();
    
    // Aplica o filtro inicial
    this.filtrar('Todas');
  }

  resetarFormulario(): Consulta {
    return {
      id: 0,
      paciente: '',
      medico: '',
      data: '',
      horario: '',
      tipo: '',
      status: 'Agendada'
    };
  }

  // Lógica das Abas (Tabs)
  filtrar(status: string) {
    this.filtroAtual = status;
    if (status === 'Todas') {
      this.consultasFiltradas = this.listaConsultas;
    } else {
      this.consultasFiltradas = this.listaConsultas.filter(c => c.status === status);
    }
  }

  // --- MODAIS ---

  abrirModalNovo() {
    this.consultaForm = this.resetarFormulario();
    const modal = new bootstrap.Modal(document.getElementById('novaConsultaModal'));
    modal.show();
  }

  abrirModalEditar(consulta: Consulta) {
    this.consultaForm = { ...consulta };
    const modal = new bootstrap.Modal(document.getElementById('novaConsultaModal')); // Usamos o mesmo modal
    modal.show();
  }

  salvar() {
    this.dataService.salvarConsulta(this.consultaForm);
    this.listaConsultas = this.dataService.getConsultas(); // Recarrega lista original
    this.filtrar(this.filtroAtual); // Re-aplica o filtro da aba atual
    
    this.fecharModal('novaConsultaModal');
    alert('Consulta salva com sucesso!');
  }

  cancelarConsulta(consulta: Consulta) {
    if(confirm(`Deseja cancelar a consulta de ${consulta.paciente}?`)) {
      this.dataService.cancelarConsulta(consulta.id);
      this.listaConsultas = this.dataService.getConsultas();
      this.filtrar(this.filtroAtual);
    }
  }

  fecharModal(modalId: string) {
    const modalElement = document.getElementById(modalId);
    if (modalElement) {
      const modalInstance = bootstrap.Modal.getInstance(modalElement);
      if (modalInstance) modalInstance.hide();
    }
  }
}