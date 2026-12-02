function verificarLogin() {
    const usuario = JSON.parse(
        localStorage.getItem("usuarioLogado")
    );

    return usuario;
}
const usuario = verificarLogin();

const agendamentos = JSON.parse(
    localStorage.getItem("agendamentos")
) || [];

let doacoes = 0;

if (usuario) {
    const historico = agendamentos.filter(
        agendamento =>
            agendamento.usuarioId === usuario.id &&
            agendamento.status === "confirmado"
    );

    doacoes = historico.length;
}

let nivel = "";
let porcentagem = 0;


if (doacoes >= 10) {
    nivel = "Ouro";
    porcentagem = 100;
}
else if (doacoes >= 5) {
    nivel = "Prata";
    porcentagem = (doacoes / 10) * 100;
}
else if (doacoes >= 1) {
    nivel = "Bronze";
    porcentagem = (doacoes / 5) * 100;
}
else {
    nivel = "Sem nível";
    porcentagem = 0;
}


document.getElementById("nivelAtual").innerText = nivel;

document.getElementById("quantidadeDoacoes").innerText =
    doacoes + " doações";

document.getElementById("barraProgresso").style.width =
    porcentagem + "%";

if (doacoes >= 10) {
    document.getElementById("textoProgresso").innerText =
        "Nível máximo alcançado!";
}
else if (doacoes >= 5) {
    document.getElementById("textoProgresso").innerText =
        doacoes + " / 10 doações para Ouro";
}

else if (doacoes >= 1) {
    document.getElementById("textoProgresso").innerText =
        doacoes + " / 5 doações para Prata";
}
else {
    document.getElementById("textoProgresso").innerText =
        "Faça sua primeira doação para alcançar o nível Bronze!";
}


let cardAtual = document.getElementById("card" + nivel);

if (cardAtual != null) {
    cardAtual.style.border = "2px solid #A61B1B";

    cardAtual.innerHTML +=
        '<span class="badge rounded-pill mt-3" style="background-color: #A61B1B;">Seu nível</span>';
}

function configurarMenuUsuario() {

    const menu =
        document.getElementById(
            "menuNavegacao"
        );

    const linkLogo =
        document.getElementById(
            "linkLogo"
        );

    if (!menu) {
        return;
    }

    menu.innerHTML = `

        <li class="nav-item">
            <a class="nav-link" href="/src/pages/HomeUsuario.html">
                <i class="fa-solid fa-house me-2"></i>
                Início
            </a>
        </li>

        <li class="nav-item">
            <a class="nav-link" href="/src/pages/ComoDoar.html">
                <i class="fa-solid fa-hand-holding-heart me-2"></i>
                Como Doar
            </a>
        </li>

        <li class="nav-item">
            <a class="nav-link" href="/src/pages/MitosVerdades.html">
                <i class="fa-solid fa-circle-question me-2"></i>
                Mitos e Verdades
            </a>
        </li>

        <li class="nav-item">
            <a class="nav-link" href="/src/pages/LocalizarHemocentro.html">
                <i class="fa-solid fa-location-dot me-2"></i>
                Localizar Hemocentro
            </a>
        </li>

        <li class="nav-item">
            <a class="nav-link" href="/src/pages/Agendamento.html">
                <i class="fa-solid fa-calendar-check me-2"></i>
                Agendamento
            </a>
        </li>

        <li class="nav-item">
            <a class="nav-link" href="/src/pages/Agenda.html">
                <i class="fa-solid fa-calendar-days me-2"></i>
                Sua Agenda
            </a>
        </li>

        <li class="nav-item">
            <a class="nav-link" href="/src/pages/Historico.html">
                <i class="fa-solid fa-clock-rotate-left me-2"></i>
                Histórico de Doação
            </a>
        </li>

        <li class="nav-item">
            <a class="nav-link" href="/src/pages/SistemasBeneficios.html">
                <i class="fa-solid fa-gift me-2"></i>
                Sistema de Benefícios
            </a>
        </li>

        <li class="nav-item">
            <a class="nav-link" href="/src/pages/Fidelizacao.html">
                <i class="fa-solid fa-medal me-2"></i>
                Fidelização
            </a>
        </li>

        <li class="nav-item">
            <a class="nav-link" href="/src/pages/Campanhas.html">
                <i class="fa-solid fa-bullhorn me-2"></i>
                Campanhas
            </a>
        </li>

        <li class="nav-item">
            <a class="nav-link" href="/src/pages/ContaUsuario.html">
                <i class="fa-solid fa-user me-2"></i>
                Minha Conta
            </a>
        </li>

    `;

    if (linkLogo) {

        linkLogo.href =
            "/src/pages/HomeUsuario.html";

    }

}

configurarMenuUsuario();