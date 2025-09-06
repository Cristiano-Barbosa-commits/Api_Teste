  export class pagamentoModel {
    cod
    codAss;
    valorPago;
    dataPagamento;
    
  
    constructor(cod, codAss, valorPago, dataPagamento) {
      this.cod = cod;
      this.codAss = codAss;
      this.valorPago = valorPago;
      this.dataPagamento = dataPagamento;
    
    }
    
  }