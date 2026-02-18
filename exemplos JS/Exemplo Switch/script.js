var inputDayofWeek = document.getElementById("inptweekday");//Obtém o elemento de entrada do dia da semana usando o método getElementById() e armazena a referência na variável inputDayofWeek

function showWeekday() {//Declaração da função showWeekday que será chamada quando o botão for clicado
    
    var dayOfWeek = parseInt(inputDayofWeek.value);//Converte o valor do input para um número inteiro usando a função parseInt() e armazena o resultado na variável dayOfWeek
    
    switch (dayOfWeek) {//Estrutura de controle de fluxo que avalia uma expressão e executa um bloco de código correspondente ao valor da expressão
        case 1://Caso em que dayOfWeek é igual a 1
            alert("Segunda-Feira");//Exibe um alerta com a mensagem "Segunda-Feira"Alert é uma função que exibe uma caixa de diálogo com uma mensagem e um botão "OK"
            break;

            case 2: 
            alert("Terça-Feira");
            break;

            case 3:
            alert("Quarta-Feira");
            break;

            case 4:
            alert("Quinta-Feira");
            break;

            case 5:
            alert("Sexta-Feira");
            break;

            case 6:
            alert("Sábado");
            break;

            case 7:
            alert("Domingo");
            break;

        default:
            alert("Não foi possivel identificar o dia da semana, tente novamente!");//Caso nenhum dos casos anteriores seja atendido, exibe um alerta com a mensagem "Não foi possível identificar o dia da semana, tente novamente!"   
            break;
    }   

}