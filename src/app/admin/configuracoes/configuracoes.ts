import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-configuracoes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './configuracoes.html', // Verifique o nome do arquivo
  styleUrl: './configuracoes.css'
})
export class ConfiguracoesComponent {

  clinica = {
    nome: 'Med Clinical',
    cnpj: '00.000.000/0000-00',
    telefone: '(11) 3000-0000',
    email: 'contato@clinica.com',
    endereco: 'Rua Exemplo, 123 - São Paulo, SP'
  };

  config = {
    notificacaoEmail: true,
    notificacaoSms: false,
    temaEscuro: false
  };

  salvarDados() {
    alert('Dados da clínica salvos com sucesso!');
  }

  salvarPreferencias() {
    alert('Preferências atualizadas!');
    // Aqui você poderia salvar no LocalStorage se quisesse
  }
}