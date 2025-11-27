const numeroSorteado = Math.floor(Math.random() * 99 + 1)

console.log(numeroSorteado)

let tentativas = 5

function conferirChute(){
    let chute = Number(document.getElementById('chute').value)
    if (numeroSorteado == chute)
        {document.getElementById('resultadoChute').textContent = ('Parabéns, você acertou! Recarregue a página quando quiser tentar de novo.')}
    else if (numeroSorteado > chute)
        {document.getElementById('resultadoChute').textContent = ('O número certo é maior que o chute. Tente de novo.')}
    else if (numeroSorteado < chute)
        {document.getElementById('resultadoChute').textContent = ('O número certo é menor que o chute. Tente de novo.')}
    tentativas --
    document.getElementById('tentativasRestantes').textContent = (`Você possui ${tentativas} tentativa(s) restante(s).`)
    if (tentativas == 0) {
    document.getElementById('resultadoChute').textContent = (`Você perdeu! O númera era ${numeroSorteado}. Recarregue a página para jogar novamente.`)}
    if (numeroSorteado == chute || tentativas == 0) 
        {document.getElementById('botaoChute').disabled = true}
}