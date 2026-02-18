const produtos = [  {nome: "Computador", categoria: "Eletrônicos", preco: 2000}, 
                    {nome: "Notebook", categoria: "Eletrônicos", preco: 3500},
                    {nome: "Fone de Ouvidos", categoria: "Eletrônicos", preco: 219}];

                    let produtoTabela = document.getElementById("produtoLista");

for(i=0; i< produtos.length; i++){ 
    let produtoTabelaLinha = document.createElement("tr");
    
    let produtoTabelaDadoNome = document.createElement("td");
    produtoTabelaDadoNome.innerHTML = produtos[i].nome;
    produtoTabelaLinha.appendChild(produtoTabelaDadoNome);
    produtoTabela.appendChild(produtoTabelaLinha);

    let produtoTabelaDadoCategoria = document.createElement("td");
    produtoTabelaDadoCategoria.innerHTML = produtos[i].categoria;
    produtoTabelaLinha.appendChild(produtoTabelaDadoCategoria);
    produtoTabela.appendChild(produtoTabelaLinha);  

    let produtoTabelaDadoPreco = document.createElement("td");
    produtoTabelaDadoPreco.innerHTML = produtos[i].preco;
    produtoTabelaLinha.appendChild(produtoTabelaDadoPreco);
    produtoTabela.appendChild(produtoTabelaLinha);


}


//inner HTML é uma propriedade que pode ser usada para obter ou definir o conteúdo HTML de um elemento. No exemplo acima, estamos usando innerHTML para definir o conteúdo da célula da tabela com o nome do produto.