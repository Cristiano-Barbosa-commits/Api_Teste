import { validate } from 'bycontract';
import { Injectable, Dependencies } from '@nestjs/common';
import { OrcamentoRepositoryORM } from '../../adaptInterface/Persistence/Repositories/OrcamentoORM.repository';
import { ServicoEstoque } from './ServicoEstoque';
import { OrcamentoModel } from '../entities/OrcamentoModel';
import { IOrcamentoModelRepository } from '../repositories/IOrcamentoModelRepository';
import { ItemPedido } from '../../adaptInterface/Persistence/Entities/ItemPedido.entity';
import { IImposto, ImpostoEstadual2023 } from './Impostos';
import { PromoFactory } from './Promocoes';

@Injectable()
@Dependencies(OrcamentoRepositoryORM, ServicoEstoque, ImpostoEstadual2023, PromoFactory)
export class ServicoVendas {
    constructor(orcamentoRepository, servicoEstoque, calcImposto, promoFactory) {
        validate(orcamentoRepository, IOrcamentoModelRepository);
        validate(servicoEstoque, ServicoEstoque);
        validate(calcImposto,IImposto);
        this.orcamentoRepository = orcamentoRepository;
        this.servicoEstoque = servicoEstoque;
        this.calcImposto = calcImposto;
        this.promoFactory = promoFactory;
    }

    async produtosDisponiveis() {
        return this.itemDeEstoqueRepository.todosComEstoque();
    }

    async recuperaOrcamentoPorId(id) {
        return this.orcamentoRepository.recuperaPorId(id);
    }

    async alteraPromo(nomePromo){
        return this.promoFactory.setPromo(nomePromo);
    }

    async criaOrcamento(itens) {
        let novoOrcamento = new OrcamentoModel();
        let novosItens = [];
        let custobasico = 0;
        for (let item of itens) {
            let produto = await this.servicoEstoque.produtoPorCodigo(item.codProd);
            let novoItem = new ItemPedido();
            novoItem.produto = produto;
            novoItem.qtdade = item.qtdade;
            novosItens.push(novoItem);
            custobasico += (parseInt(produto.preco) * parseInt(item.qtdade));
        }
        novoOrcamento.itens = novosItens;
        novoOrcamento.custo = custobasico;
        novoOrcamento.imposto = this.calcImposto.calculoImposto(custobasico);
        let promocao = this.promoFactory.createPromo();
        novoOrcamento.desconto = promocao.calculoDesconto(custobasico,itens); 
        novoOrcamento.valorPago = novoOrcamento.custo + novoOrcamento.imposto + novoOrcamento.desconto;
        novoOrcamento.efetivado = false;
        return this.orcamentoRepository.cadastra(novoOrcamento);
    }

    async efetivaOrcamento(id) {
        // Recupera o orçamento
        let orcamento = await this.orcamentoRepository.recuperaPorId(id);
        let ok = true;
        // Verifica se tem quantidade em estoque para todos os itens
        for (let item of orcamento.itens) {
            let qtdade = await this.servicoEstoque.qtdadeEmEstoque(item.produto.codigo);
            if (qtdade <= item.qtdade) {
                ok = false;
                break;
            }
        }
        // Se tem quantidade para todos os itens, da baixa no estoque para todos
        if (ok) {
            for (let item of orcamento.itens) {
                let qtdade = await this.servicoEstoque.qtdadeEmEstoque(item.produto.codigo);
                if (qtdade >= item.qtdade) {
                    await this.servicoEstoque.baixaEstoque(item.produto.codigo, item.qtdade);
                }
            }
            // Marca o orcamento como efetivado
            this.orcamentoRepository.marcaComoEfetivado(id);
            return true;
        }
        return false;
    }
}