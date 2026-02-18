var inputPlayer1 = document.getElementById('player1');
var inputPlayer2 = document.getElementById('player2');


function showResult(){

    //Mostra 3 possiveis resultados: Player 1 ganha, Player 2 ganha ou Empate

    var scorePlayer1 = parseFloat(inputPlayer1.value);
    var scorePlayer2 = parseFloat(inputPlayer2.value);

    if (scorePlayer1 > scorePlayer2) {
       
        alert("O Jogador 1 ganhou!");
    
    } else if (scorePlayer2 > scorePlayer1) {
        
        alert("O jogador 2 ganhou!");
    
    } else {
        
        alert("Empate!");
    }
}