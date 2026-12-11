
const perguntas = [
    {
        pergunta: "O que é Inteligência Artificial?",
        alternativas: [
            "Tecnologia que simula capacidades humanas",
            "Um computador",
            "Uma rede social"
        ],
        correta: 0
    },
    {
        pergunta: "Onde encontramos Inteligência Artificial?",
        alternativas: [
            "Somente em jogos",
            "Em assistentes virtuais e aplicativos",
            "Apenas em laboratórios"
        ],
        correta: 1
    },
    {
        pergunta: "A IA pode cometer erros?",
        alternativas: [
            "Não",
            "Sim",
            "Somente desligada"
        ],
        correta: 1
    }
];

let perguntaAtual = 0;
let pontuacao = 0;

function iniciarMissao() {
    perguntaAtual = 0;
    pontuacao = 0;

    document.getElementById("iniciar").style.display = "none";
    document.getElementById("historia").textContent =
        "Sua missão começou!";

    mostrarPergunta();
}

function mostrarPergunta() {
    const pergunta = perguntas[perguntaAtual];

    document.getElementById("pergunta").textContent =
        pergunta.pergunta;

    document.getElementById("resultado").textContent = "";

    const alternativas = document.getElementById("alternativas");
    alternativas.innerHTML = "";

    pergunta.alternativas.forEach((alternativa, indice) => {
        const botao = document.createElement("button");

        botao.textContent = alternativa;
        botao.onclick = () => verificarResposta(indice);

        alternativas.appendChild(botao);
    });
}

function verificarResposta(resposta) {
    if (resposta === perguntas[perguntaAtual].correta) {
        pontuacao++;
        document.getElementById("resultado").textContent =
            "Resposta correta!";
    } else {
        document.getElementById("resultado").textContent =
            "Resposta incorreta!";
    }

    perguntaAtual++;

    setTimeout(proximaPergunta, 800);
}

function proximaPergunta() {
    if (perguntaAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        finalizarMissao();
    }
}

function finalizarMissao() {
    document.getElementById("pergunta").textContent =
        "Missão concluída!";

    document.getElementById("historia").textContent =
        "Você completou sua jornada pela Inteligência Artificial!";

    document.getElementById("alternativas").innerHTML = "";

    document.getElementById("resultado").textContent =
        "Você acertou " + pontuacao + " de " + perguntas.length + "!";

    const botao = document.getElementById("iniciar");
    botao.textContent = "Jogar novamente";
    botao.style.display = "block";
}
