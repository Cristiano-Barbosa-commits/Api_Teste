import { validate } from 'bycontract';
import { Injectable, Dependencies } from '@nestjs/common';
import { ServicoCliente } from '../domain/services/ServicoCliente';

@Injectable()
@Dependencies(ServicoCliente)
export class ListaCliente_UC {
  constructor(servicoCliente) {
    validate(servicoCliente, ServicoCliente);
    this.servicoCliente = servicoCliente;
  }

  // Se vier código, busca um cliente. Senão, lista todos.
  async run(codigo = null) {
    if (codigo) {
      return await this.servicoCliente.clientePorCodigo(codigo);
    }
    return await this.servicoCliente.todosClientes();
  }
}