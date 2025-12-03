import { Component } from '@angular/core';
import { Produto } from '../models/produto';

@Component({
  selector: 'app-shopping-list',
  templateUrl: './shopping-list.component.html',
  styleUrls: ['./shopping-list.component.scss']
})
export class ShoppingListComponent {
  nomeProduto: string = '';
  precoProduto: number = 0;
  unidadeProduto: number = 0;

  produtos: Produto [] = [];
  
  produtosExcluidos: Produto [] = [];

  
  adicionarProduto() {
    if(!this.nomeProduto || this.precoProduto <= 0 || this.unidadeProduto <= 0) {
      alert('Fill in all fields correctly before adding the product');
      return;
    }
    const novoProduto = {
      nome: this.nomeProduto,
      preco: this.precoProduto,
      unidade: this.unidadeProduto,
    };
    this.produtos.push(novoProduto);

    this.nomeProduto = '';
    this.precoProduto = 0;
    this.unidadeProduto = 0;
  }

  
  aoClicarNoBotaoExcluirProd(indice: number) {
    const confirmar = confirm('Deseja realmente excluir este produto?');
    if(confirmar) {
      const produtoRemovido = this.produtos.splice(indice, 1)[0];
      this.produtosExcluidos.push(produtoRemovido);
    }
  
}


    get total(): number {
    return this.produtos.reduce((soma, { preco, unidade }) => soma + preco * unidade, 0);
  }



}
