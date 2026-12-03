
const dataCopa = new Date("2027-06-24T00:00:00-03:00").getTime();

const diasElemento = document.getElementById("dias");
const horasElemento = document.getElementById("horas");
const minutosElemento = document.getElementById("minutos");
const contagem = document.getElementById("contagem");
const mensagem = document.getElementById("mensagem-copa");

function atualizarContagem() {
    const agora = new Date().getTime();
    const diferenca = dataCopa - agora;

    if (diferenca <= 0) {
        contagem.hidden = true;
        mensagem.textContent = "A Copa do Mundo Feminina 2027 já começou!";
        return;
    }

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    const horas = Math.floor(
        (diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    const minutos = Math.floor(
        (diferenca % (1000 * 60 * 60)) / (1000 * 60)
    );

    diasElemento.textContent = String(dias).padStart(2, "0");
    horasElemento.textContent = String(horas).padStart(2, "0");
    minutosElemento.textContent = String(minutos).padStart(2, "0");
}

atualizarContagem();

setInterval(atualizarContagem, 1000);
