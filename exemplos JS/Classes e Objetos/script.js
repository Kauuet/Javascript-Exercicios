var pessoa = { nome: 'Kauet', idade: 23,};

class Pessoa {//Definição da classe
    constructor(nome, idade, endereco) {//Construtor da classe
        
        this.nome = nome;//Atributos da classe
        this.idade = idade;//This é usado para referenciar os atributos da classe
        this.endereco = endereco;//.endereco é o nome do atributo e endereco é o valor passado como parâmetro no construtor
        //utilizei = endereco para atribuir o valor do parâmetro ao atributo da classe, valor que será passado quando a classe for instanciada

    }   

    andar(){//Método 

        console.log ('a pessoa ' + this.nome + ' está andando');//Uso do this para referenciar o atributo da classe
    
    }
}

var pessoa1 = new Pessoa ('Kauet', 23 , 'Cidade Ocidental');//Instância da classe