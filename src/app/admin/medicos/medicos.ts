import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../data';
import { Medico } from '../types';

declare var bootstrap: any;

@Component({
  selector: 'app-medicos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './medicos.html',
  styleUrl: './medicos.css'
})
export class MedicosComponent implements OnInit {

  listaMedicos: Medico[] = [];
  
  // Objeto para controlar o formulário
  medicoForm: Medico = this.resetarFormulario();

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.carregarDados();
  }

  carregarDados() {
    this.listaMedicos = this.dataService.getMedicos();
  }

  resetarFormulario(): Medico {
    return {
      id: 0,
      nome: '',
      crm: '',
      especialidade: '',
      telefone: '',
      email: '',
      horario: '',
      status: 'Disponível'
    };
  }

  // Função visual para pegar as iniciais (Ex: João Santos -> JS)
  getIniciais(nome: string): string {
    const nomes = nome.split(' ');
    if (nomes.length >= 2) {
      return (nomes[0][0] + nomes[1][0]).toUpperCase();
    }
    return nome.substring(0, 2).toUpperCase();
  }

  // --- MODAIS ---

  abrirModalNovo() {
    this.medicoForm = this.resetarFormulario();
    const modal = new bootstrap.Modal(document.getElementById('novoMedicoModal'));
    modal.show();
  }

  abrirModalEditar(medico: Medico) {
    this.medicoForm = { ...medico }; // Cópia para edição
    const modal = new bootstrap.Modal(document.getElementById('editarMedicoModal'));
    modal.show();
  }

  salvar() {
    this.dataService.salvarMedico(this.medicoForm);
    this.carregarDados();
    this.fecharModal('novoMedicoModal');
    this.fecharModal('editarMedicoModal');
    alert('Médico salvo com sucesso!');
  }

  prepararExclusao(medico: Medico) {
    this.medicoForm = medico;
    const modal = new bootstrap.Modal(document.getElementById('excluirMedicoModal'));
    modal.show();
  }

  confirmarExclusao() {
    this.dataService.excluirMedico(this.medicoForm.id);
    this.carregarDados();
    this.fecharModal('excluirMedicoModal');
  }

  fecharModal(modalId: string) {
    const modalElement = document.getElementById(modalId);
    if (modalElement) {
      const modalInstance = bootstrap.Modal.getInstance(modalElement);
      if (modalInstance) modalInstance.hide();
    }
  }
}