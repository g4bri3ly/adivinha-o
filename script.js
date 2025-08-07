let numeroSecreto;
let tentativasRestantes;

function iniciarJogo() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  tentativasRestantes = 7;
  document.getElementById("mensagem").textContent = '';
  document.getElementById("palpite").value = '';
  document.getElementById("palpite").disabled = false;
  document.querySelector("button").disabled = false;
  document.getElementById("btnReiniciar").style.display = "none";
}

function verificarPalpite() {
  const entrada = document.getElementById("palpite").value;
  const mensagem = document.getElementById("mensagem");

  const palpite = parseInt(entrada);
  if (isNaN(palpite) || palpite < 1 || palpite > 100) {
    mensagem.textContent = "⚠️ Digite um número entre 1 e 100.";
    return;
  }

  tentativasRestantes--;

  if (palpite === numeroSecreto) {
    mensagem.textContent = `🎉 Parabéns! Você acertou o número ${numeroSecreto}!`;
    fimDeJogo();
  } else if (tentativasRestantes === 0) {
    mensagem.textContent = `❌ Suas tentativas acabaram. O número era ${numeroSecreto}.`;
    fimDeJogo();
  } else {
    mensagem.textContent = palpite < numeroSecreto
      ? `🔺 O número secreto é MAIOR. Tentativas restantes: ${tentativasRestantes}`
      : `🔻 O número secreto é MENOR. Tentativas restantes: ${tentativasRestantes}`;
  }

  document.getElementById("palpite").value = '';
}

function fimDeJogo() {
  document.getElementById("palpite").disabled = true;
  document.querySelector("button").disabled = true;
  document.getElementById("btnReiniciar").style.display = "inline-block";
}

window.onload = iniciarJogo;
