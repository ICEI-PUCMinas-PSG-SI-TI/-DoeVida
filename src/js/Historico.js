
const usuario = verificarLogin();

function carregarHistorico() {

    const listaHistorico =
        document.getElementById("listaHistorico");

    const agendamentos = JSON.parse(
        localStorage.getItem("agendamentos")
    ) || [];

    const usuarios = JSON.parse(
        localStorage.getItem("usuarios")
    ) || [];

    const historico = agendamentos.filter(
        agendamento =>
            agendamento.usuarioId === usuario.id &&
            agendamento.status === "confirmado"
    );

    if (historico.length === 0) {

        listaHistorico.innerHTML =
            "<p class='text-center'>Você ainda não possui doações confirmadas.</p>";

        return;
    }

    historico.sort(function(a, b) {

        return new Date(b.data + "T" + b.horario) -
               new Date(a.data + "T" + a.horario);

    });

    const ultimaDoacao = historico[0];

    const hemocentro = usuarios.find(
        usuario =>
            usuario.id === ultimaDoacao.hemocentroId
    );

    const nomeHemocentro = hemocentro
        ? hemocentro.nomeInstituicao
        : "Hemocentro não encontrado";

    const dataFormatada =
        ultimaDoacao.data.split("-").reverse().join("/");

    document.getElementById("dataDoacao").textContent =
        dataFormatada;

    document.getElementById("horarioDoacao").textContent =
        ultimaDoacao.horario;

    document.getElementById("localDoacao").textContent =
        nomeHemocentro;

    document.getElementById("sangueDoacao").textContent =
        ultimaDoacao.sangue;

}

document.addEventListener("DOMContentLoaded", () => {

    carregarHistorico();

});
