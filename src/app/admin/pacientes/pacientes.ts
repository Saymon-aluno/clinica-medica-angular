import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Para usar *ngFor e *ngIf
import { FormsModule } from '@angular/forms';   // Para usar [(ngModel)] nos inputs
import { Paciente } from '../types';            // O "Molde"
import { DataService } from '../data';

// Permite usar o Bootstrap JS para abrir/fechar modais via código
declare var bootstrap: any;

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [CommonModule, FormsModule], // <--- IMPORTANTE: Sem isso a tela quebra
  templateUrl: './pacientes.html',
  styleUrl: './pacientes.css'
})
export class PacientesComponent implements OnInit {

  listaPacientes: Paciente[] = [];
  pacientesFiltrados: Paciente[] = [];
  termoBusca: string = '';

  // Objeto vazio para controlar o formulário (Novo ou Editar)
  pacienteForm: Paciente = this.resetarFormulario();

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.carregarDados();
  }

  // Busca os dados do serviço
  carregarDados() {
    this.listaPacientes = this.dataService.getPacientes();
    this.filtrar(); // Atualiza a lista visual
  }

  // Função para limpar o formulário
  resetarFormulario(): Paciente {
    return {
      id: 0,
      nome: '',
      idade: null as any,
      cpf: '',
      genero: '',
      telefone: '',
      email: '',
      cep: '',
      logradouro: '',
      numero: '',
      bairro: '',
      cidade: '',
      uf: '',
      status: 'ativo'
    };
  }

  // Lógica da Barra de Busca
  filtrar() {
    if (!this.termoBusca) {
      this.pacientesFiltrados = this.listaPacientes;
    } else {
      const termo = this.termoBusca.toLowerCase();
      this.pacientesFiltrados = this.listaPacientes.filter(p => 
        p.nome.toLowerCase().includes(termo) || 
        p.cpf.includes(termo) ||
        p.telefone.includes(termo)
      );
    }
  }

  // Botão "Novo Paciente"
  abrirModalNovo() {
    this.pacienteForm = this.resetarFormulario();
    // Abre o modal pelo ID do HTML
    const modal = new bootstrap.Modal(document.getElementById('novoPacienteModal'));
    modal.show();
  }

  // Botão "Editar" (Lápis)
  abrirModalEditar(paciente: Paciente) {
    // Cria uma CÓPIA do paciente para não editar a tabela em tempo real antes de salvar
    this.pacienteForm = { ...paciente };
    
    // Abre o modal de edição
    const modal = new bootstrap.Modal(document.getElementById('editarPacienteModal'));
    modal.show();
  }

  // Botão "Salvar" (Nos dois modais)
  salvar() {
    this.dataService.salvarPaciente(this.pacienteForm);
    this.carregarDados(); // Atualiza a tabela
    
    // Fecha os modais
    this.fecharModal('novoPacienteModal');
    this.fecharModal('editarPacienteModal');
    
    alert('Paciente salvo com sucesso!');
  }

  // Botão "Excluir" (Lixeira)
  prepararExclusao(paciente: Paciente) {
    this.pacienteForm = paciente; // Guarda quem vamos excluir
    const modal = new bootstrap.Modal(document.getElementById('excluirPacienteModal'));
    modal.show();
  }

  confirmarExclusao() {
    this.dataService.excluirPaciente(this.pacienteForm.id);
    this.carregarDados();
    this.fecharModal('excluirPacienteModal');
  }

  // Função auxiliar para fechar modal
  fecharModal(modalId: string) {
    const modalElement = document.getElementById(modalId);
    if (modalElement) {
      const modalInstance = bootstrap.Modal.getInstance(modalElement);
      if (modalInstance) modalInstance.hide();
    }
  }
}