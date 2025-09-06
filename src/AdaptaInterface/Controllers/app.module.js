import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListaCliente_UC } from '../../aplication/listarClienteUC.js';

import { ClienteRepositoryORM } from '../Persistence/Repositories/ClienteORM.repository.js';
import { Cliente } from '../Persistence/Entities/Cliente.entity.js';
import {ServicoCliente } from '../../domain/services/ServicoCliente.js'

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'sql10.freesqldatabase.com',
      port: 3306,
      username: 'sql10795397',
      password: 'JEkvIpkpEh',
      database: 'sql10795397',
      synchronize: true,
      autoLoadEntities: true,
    }),
    TypeOrmModule.forFeature([Cliente]),
  ],
  controllers: [AppController],
  providers: [
    ClienteRepositoryORM,
    ListaCliente_UC,
    ServicoCliente,
    {
      provide: 'IClienteRepository',
      useClass: ClienteRepositoryORM,
    },
  ],
  exports: ['IClienteRepository'],
})
export class AppModule {}
