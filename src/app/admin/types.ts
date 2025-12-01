export interface Paciente {
    id: number;
    nome: string;
    idade: number | null; // Pode ser nulo enquanto digita
    cpf: string;
    genero: string;
    telefone: string;
    email: string;
    
    // Endereço Separado
    cep: string;
    logradouro: string;
    numero: string;
    bairro: string;
    cidade: string;
    uf: string;
    
    status: 'ativo' | 'inativo';
}
export interface Medico {
    id: number;
    nome: string;
    crm: string;
    especialidade: string;
    telefone: string;
    email: string;
    horario: string;
    status: 'Disponível' | 'Ocupado';
}
export interface Consulta {
    id: number;
    paciente: string; // Nome do paciente
    medico: string;   // Nome do médico
    data: string;
    horario: string;
    tipo: string;     // Ex: Consulta Geral, Cardiologia
    status: 'Agendada' | 'Em Andamento' | 'Concluída' | 'Cancelada';
}