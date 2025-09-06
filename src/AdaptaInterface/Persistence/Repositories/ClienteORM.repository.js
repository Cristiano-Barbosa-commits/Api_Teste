import { Injectable, Dependencies } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Cliente } from '../Entities/Cliente.entity.js';
import { ClienteModel } from '../../../../src/domain/entities/Cliente.model.js';
import { IClienteModelRepository } from '../../../domain/repositories/ICliente.repository.js';

@Injectable()
@Dependencies(getRepositoryToken(Cliente))
export class ClienteRepositoryORM extends IClienteModelRepository {
  #clienteRep;

  constructor(clientes) {
    super();
    this.#clienteRep = clientes;
  }

  async recuperaPorId(codigo) {
    const resp = await this.#clienteRep.findOneBy({ codigo });
    return ClienteRepositoryORM.createFromObject(resp);
  }

  async todos() {
    const resp = await this.#clienteRep.find();
    return resp.map(cliente => ClienteRepositoryORM.createFromObject(cliente));
  }

  static createFromObject({ codigo, nome, email }) {
    return new ClienteModel(codigo, nome, email);
  }
}