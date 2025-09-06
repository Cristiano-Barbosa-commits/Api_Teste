import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cliente } from '../Persistence/Entities/Cliente.entity.js';
import { ClienteORMRepository } from '../Persistence/Repositories/ClienteORM.repository.js';
import { ServicoCliente } from '../../application/services/ServicoCliente.js';
import { ClienteController } from '../Controllers/ClienteController.js';

@Module({
  imports: [TypeOrmModule.forFeature([Cliente])],
  controllers: [ClienteController],
  providers: [
    ServicoCliente,
    {
      provide: 'IClienteRepository',
      useClass: ClienteORMRepository,
    },
  ],
  exports: [ServicoCliente],
})
export class ClienteModule {}
