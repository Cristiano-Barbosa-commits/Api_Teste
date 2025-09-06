import { Controller, Dependencies, Get, Post, Param, Body, Bind } from '@nestjs/common';
import { ListaCliente_UC } from '../../aplication/listarClienteUC';
import { ServicoCliente } from '../../domain/services/ServicoCliente';

@Controller('gestao/cliente')
@Dependencies(ListaCliente_UC, ServicoCliente)
export class AppController {
  constructor(listaClienteUC, servicoCliente) {
    this.listaClienteUC = listaClienteUC;
    this.servicoCliente = servicoCliente;
  }

  // Lista todos os clientes
  @Get()
  async getAll() {
    return await this.listaClienteUC.run();
  }

  // Busca cliente pelo código
  @Get(':codigo')
  @Bind(Param())
  async cliente(param) {
    return await this.listaClienteUC.run(param.codigo);
  }

  // Cadastra cliente
  @Post()
  @Bind(Body())
  async create(cliente) {
    return await this.servicoCliente.cadastrarCliente(cliente);
  }
}
