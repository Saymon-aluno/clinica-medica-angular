import { Injectable } from '@angular/core';
import { Paciente, Medico, Consulta } from './types'; // <--- Agora importa Consulta também

@Injectable({
  providedIn: 'root'
})
export class DataService {

  // ==========================================
  // DADOS INICIAIS (PACIENTES)
  // ==========================================
  private pacientes: Paciente[] = [
    {
      id: 1,
      nome: 'Maria Silva',
      idade: 45,
      cpf: '123.456.789-00',
      genero: 'Feminino',
      telefone: '(11) 98765-4321',
      email: 'maria@email.com',
      cep: '01000-000',
      logradouro: 'Rua das Flores',
      numero: '123',
      bairro: 'Centro',
      cidade: 'São Paulo',
      uf: 'SP',
      status: 'ativo'
    },
    {
      id: 2,
      nome: 'João Santos',
      idade: 32,
      cpf: '222.333.444-55',
      genero: 'Masculino',
      telefone: '(11) 99999-8888',
      email: 'joao@email.com',
      cep: '01310-100',
      logradouro: 'Av. Paulista',
      numero: '1000',
      bairro: 'Bela Vista',
      cidade: 'São Paulo',
      uf: 'SP',
      status: 'ativo'
    }
  ];

  // ==========================================
  // DADOS INICIAIS (MÉDICOS)
  // ==========================================
  private medicos: Medico[] = [
    {
      id: 1,
      nome: 'Dr. João Santos',
      crm: '12345/SP',
      especialidade: 'Clínico Geral',
      telefone: '(11) 99876-5432',
      email: 'joao.santos@clinica.com',
      horario: 'Seg-Sex: 8h-16h',
      status: 'Disponível'
    },
    {
      id: 2,
      nome: 'Dra. Ana Costa',
      crm: '23456/SP',
      especialidade: 'Cardiologia',
      telefone: '(11) 99876-5433',
      email: 'ana.costa@clinica.com',
      horario: 'Seg-Qua-Sex: 9h-17h',
      status: 'Ocupado'
    },
    {
      id: 3,
      nome: 'Dr. Pedro Alves',
      crm: '34567/SP',
      especialidade: 'Pediatria',
      telefone: '(11) 99876-5434',
      email: 'pedro.alves@clinica.com',
      horario: 'Ter-Qui-Sab: 8h-14h',
      status: 'Disponível'
    }
  ];

  // ==========================================
  // DADOS INICIAIS (CONSULTAS) - NOVO
  // ==========================================
  private consultas: Consulta[] = [
    {
      id: 101,
      paciente: 'Maria Silva',
      medico: 'Dr. João Santos',
      data: '2025-10-10',
      horario: '09:00',
      tipo: 'Consulta Geral',
      status: 'Agendada'
    },
    {
      id: 102,
      paciente: 'Carlos Oliveira',
      medico: 'Dra. Ana Costa',
      data: '2025-10-10',
      horario: '10:30',
      tipo: 'Cardiologia',
      status: 'Em Andamento'
    },
    {
      id: 103,
      paciente: 'Fernanda Lima',
      medico: 'Dr. Pedro Alves',
      data: '2025-10-11',
      horario: '14:00',
      tipo: 'Pediatria',
      status: 'Concluída'
    }
  ];

  constructor() { }

  // ==========================================
  // MÉTODOS: PACIENTES
  // ==========================================
  
  getPacientes() {
    return this.pacientes;
  }

  salvarPaciente(paciente: Paciente) {
    if (paciente.id === 0) {
      paciente.id = new Date().getTime(); 
      this.pacientes.push(paciente);
    } else {
      const index = this.pacientes.findIndex(p => p.id === paciente.id);
      if (index !== -1) {
        this.pacientes[index] = paciente;
      }
    }
  }

  excluirPaciente(id: number) {
    this.pacientes = this.pacientes.filter(p => p.id !== id);
  }


  // ==========================================
  // MÉTODOS: MÉDICOS
  // ==========================================

  getMedicos() {
    return this.medicos;
  }

  salvarMedico(medico: Medico) {
    if (medico.id === 0) {
      medico.id = new Date().getTime();
      this.medicos.push(medico);
    } else {
      const index = this.medicos.findIndex(m => m.id === medico.id);
      if (index !== -1) {
        this.medicos[index] = medico;
      }
    }
  }

  excluirMedico(id: number) {
    this.medicos = this.medicos.filter(m => m.id !== id);
  }

  // ==========================================
  // MÉTODOS: CONSULTAS (NOVOS)
  // ==========================================
  
  getConsultas() {
    return this.consultas;
  }

  salvarConsulta(consulta: Consulta) {
    if (consulta.id === 0) {
      consulta.id = new Date().getTime();
      this.consultas.push(consulta);
    } else {
      const index = this.consultas.findIndex(c => c.id === consulta.id);
      if (index !== -1) {
        this.consultas[index] = consulta;
      }
    }
  }

  cancelarConsulta(id: number) {
    // Ao invés de deletar, mudamos o status para 'Cancelada'
    const index = this.consultas.findIndex(c => c.id === id);
    if (index !== -1) {
      this.consultas[index].status = 'Cancelada';
    }
  }
  
}