import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('clientes') // Nome da tabela no MySQL
export class Cliente {
  @PrimaryGeneratedColumn()
  codigo;

  @Column({ type: 'varchar', length: 100 })
  nome;

  @Column({ type: 'varchar', length: 150, unique: true })
  email;
}