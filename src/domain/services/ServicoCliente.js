import { validate } from 'bycontract';
import { Injectable, Dependencies } from '@nestjs/common';
import { IClienteModelRepository } from '../repositories/ICliente.repository';
import {ClienteRepositoryORM} from '../../AdaptaInterface/Persistence/Repositories/ClienteORM.repository'




@Injectable()
@Dependencies(ClienteRepositoryORM)
export class ServicoCliente {
  constructor(clienteRepository) {
    // garante que clienteRepository implementa a interface
    validate(clienteRepository, IClienteModelRepository);
    this.clienteRepository = clienteRepository;
  }

  async todosClientes() {
    return this.clienteRepository.todos();
  }

  async clientePorCodigo(codigo) {
    return this.clienteRepository.recuperaPorId(codigo);
  }

  async cadastrarCliente(cliente) {
    return this.clienteRepository.salvar(cliente);
  }

  async removerCliente(codigo) {
    return this.clienteRepository.remover(codigo);
  }
}