const dataAtual = new Date();// Criação de um objeto Date para obter a data e hora atual

console.log(dataAtual);// Exemplo de criação de um objeto Date para obter a data e hora atual, console log para exibir a data e hora atual no console do navegador

let dia = dataAtual.getDate(); // Obtenção do dia do mês usando o método getDate() do objeto Date
let mês = dataAtual.getMonth() + 1;
let ano = dataAtual.getFullYear();
let hora = dataAtual.getHours();
let minutos = dataAtual.getMinutes();

let dataAtualFormatada = `${dia}/${mês}/${ano} ${hora}:${minutos}`;// Formatação da data e hora atual no formato "dd/mm/yyyy hh:mm" 

document.getElementById("CurrDateTime").innerHTML = dataAtualFormatada;// Exemplo de função para formatar a data e hora atual, inner HTML para exibir a data e hora formatada no elemento com id "CurrDateTime"