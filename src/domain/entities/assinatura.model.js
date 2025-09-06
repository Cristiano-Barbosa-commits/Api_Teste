export class clienteModel {
    cod
    codPlan;
    codCli;
    inicioFidelidade;
    fimFidelidade;
    dataUltimoPagamento;
    custoFinal;
    descricao;
    
  
    constructor(cod, codPlan, codCli, inicioFidelidade, fimFidelidade, dataUltimoPagamento, custoFinal, descricao) {
      this.cod = cod;
      this.codPlan = codPlan;
      this.codCli = codCli;
      this.inicioFidelidade = inicioFidelidade;
      this.fimFidelidade = fimFidelidade;
      this.dataUltimoPagamento = dataUltimoPagamento;
      this.custoFinal = custoFinal;
      this.descricao = descricao;
    
    }
    
  }