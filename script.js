// =====================
// DADOS DO JOGO
// =====================

let pontos = 0;
let avatar = "";
let nomeJogador = "";
let nivelSelecionado = 1;

// Recursos
let madeira = 0;
let corda = 0;
let alimento = 0;
let energia = 5;

// Estatísticas
let acertos = 0;
let erros = 0;
let sequencia = 0;
let melhorSequencia = 0;
let recorde =
    localStorage.getItem("recordeFracterra") || 0;
    let medalhasColecao =
    JSON.parse(
    localStorage.getItem("medalhasFracterra")
    ) || [];

    let pontosAcumulados =
    Number(
        localStorage.getItem(
            "pontosTotaisFracterra"
        )
    ) || 0;


console.log(
    "PONTOS ACUMULADOS:",
    pontosAcumulados
);




// Perguntas e fases
let respostaCorreta = 0;
let faseAtual = 1;
let perguntasRespondidas = 0;

// Boss final
let bossHP = 150;

// Heróis resgatados
let heroisResgatados = [];
let conquistas = [];

// Controle do jogo
let jogoAtivo = true;
let bloqueado = false;

// =====================
// SONS
// =====================

function tocarSom(tipo) {

    console.log("Som:", tipo);

    let audio;

    if (tipo === "acerto") {

        audio = new Audio("sons/acerto.mp3");

    } else if (tipo === "erro") {

        audio = new Audio("sons/erro.mp3");

    } else if (tipo === "vitoria") {

        audio = new Audio("sons/vitoria.mp3");
    }

    if (audio) {

        audio.volume = 0.5;
        audio.play();
    }
}
// =====================
// AVATAR
// =====================

function selecionarAvatar(avatarEscolhido, botao) {

    avatar = avatarEscolhido;

    document
        .querySelectorAll(".avatarBtn")
        .forEach(btn =>
            btn.classList.remove("avatarSelecionado")
        );

    botao.classList.add("avatarSelecionado");
}

// =====================
// NÍVEL
// =====================

function selecionarNivel(nivel, botao) {

    nivelSelecionado = nivel;

    document
        .querySelectorAll(".levelBtn")
        .forEach(btn =>
            btn.classList.remove("selected")
        );

    botao.classList.add("selected");
}

// =====================
// INVENTÁRIO
// =====================

function atualizarInventario() {

    document.getElementById("wood").textContent = madeira;
    document.getElementById("rope").textContent = corda;
    document.getElementById("food").textContent = alimento;
    document.getElementById("life").textContent = energia;
}

// =====================
// GANHAR RECURSO
// =====================

function ganharRecurso() {

    let sorteio =
        Math.floor(Math.random() * 3);

    if (sorteio === 0) {

        madeira++;

    } else if (sorteio === 1) {

        corda++;

    } else {

        alimento++;
    }

    atualizarInventario();
}

//========================
// RESGATAR HEROIS
//========================


function verificarHerois() {

    if (acertos >= 15 &&
        !heroisResgatados.includes("Capitão Meio")) {

        heroisResgatados.push("Capitão Meio");
        atualizarHerois();

        console.log("Resgatou:", heroisResgatados);
    }

    if (acertos >= 20 &&
        !heroisResgatados.includes("Senhora Equivalência")) {

        heroisResgatados.push("Senhora Equivalência");
        atualizarHerois();
    }

    if (acertos >= 25 &&
        !heroisResgatados.includes("Guardião Comparador")) {

        heroisResgatados.push("Guardião Comparador");
        atualizarHerois();
    }

    if (acertos >= 25 &&
        !heroisResgatados.includes("Mestre Operador")) {

        heroisResgatados.push("Mestre Operador");
        atualizarHerois();
        console.log("Heróis atuais:", heroisResgatados);
    }

    console.log(
    "HEROIS RESGATADOS:",
    JSON.stringify(heroisResgatados)
);

atualizarHerois();

atualizarColecaoHerois();
}

// =====================
// ATUALIZAR HERÓIS
// =====================

function atualizarHerois() {

console.log(heroisResgatados);


    const area =
        document.getElementById("heroCollection");

    let html = "";

    html += heroisResgatados.includes("Capitão Meio")
        ? '<img src="img/capitao.png" width="60">'
        : '❓';

    html += heroisResgatados.includes("Senhora Equivalência")
        ? '<img src="img/equivalencia.png" width="60">'
        : '❓';

    html += heroisResgatados.includes("Guardião Comparador")
        ? '<img src="img/comparador.png" width="60">'
        : '❓';

    html += heroisResgatados.includes("Mestre Operador")
        ? '<img src="img/operador.png" width="60">'
        : '❓';

    area.innerHTML = html;
}

function atualizarGaleriaMedalhas() {

    let galeria =
        document.getElementById(
            "colecaoMedalhas"
        );

    if (medalhasColecao.length === 0) {

        galeria.innerHTML =
            "Nenhuma medalha conquistada";

        return;
    }

    galeria.innerHTML =
        medalhasColecao.join(" ");

    if (medalhasColecao.includes("🌟")) {

        galeria.innerHTML +=
            "<br><br>👑 MESTRE DAS MULTIPLICAÇÕES";
    }
}

//=========================
// PROGRESSO MESTRE
//=========================

function atualizarProgressoMestre() {

    let barra =
        document.getElementById(
            "barraEstrela"
        );


    if (!barra) return;
    let mensagem =
    document.getElementById(
        "mensagemEstrela"
    );

     if (pontosAcumulados >= 30000) {

    barra.innerHTML =
        "🌟 ESTRELA DOURADA";


    if (!medalhasColecao.includes("🌟")) {

        medalhasColecao.push("🌟");

        localStorage.setItem(
            "medalhasFracterra",
            JSON.stringify(
                medalhasColecao
            )
        );
    }

    } else if (pontosAcumulados >= 5000) {

    barra.innerHTML =
        "⭐⭐⭐⭐⭐";

    mensagem.innerHTML =
        "Falta pouco para conquistar a 🌟 Estrela Dourada";

    } else if (pontosAcumulados >= 5000) {

        barra.innerHTML =
            "⭐⭐⭐⭐☆";
            mensagem.innerHTML =
    "Continue treinando!";

    } else if (pontosAcumulados >= 2500) {

        barra.innerHTML =
            "⭐⭐⭐☆☆";
            mensagem.innerHTML =
    "Os heróis precisam de você!";

    } else if (pontosAcumulados >= 1500) {

    barra.innerHTML =
        "⭐⭐☆☆☆";

    mensagem.innerHTML =
        "Você está evoluindo!";

   } else if (pontosAcumulados >= 500) {

    barra.innerHTML =
        "⭐☆☆☆☆";

    mensagem.innerHTML =
        "Seu treinamento começou!";

    } else {

    barra.innerHTML =
        "☆☆☆☆☆";

    mensagem.innerHTML =
        "Comece sua jornada rumo à 🌟 Estrela Dourada";
    }
}



//==========================
// COLEÇÃO DE HERÓIS
//==========================
function atualizarColecaoHerois() {

    let area =
        document.getElementById(
            "heroisColecao"
        );

    if (!area) return;

    area.innerHTML = "";
    
console.log(
    "ARRAY:",
    JSON.stringify(heroisResgatados)
);



    if (typeof heroisResgatados === "undefined") {

    heroisResgatados = [];
}

    const herois = [

    {
        nome: "Capitão Meio",
        img: "img/capitao.png"
    },

    {
        nome: "Senhora Equivalência",
        img: "img/equivalencia.png"
    },

    {
        nome: "Guardião Comparador",
        img: "img/comparador.png"
    },

    {
        nome: "Mestre Operador",
        img: "img/operador.png"
    }
];


    herois.forEach(heroi => {

        let opacidade = heroisResgatados.includes(
        heroi.nome
            ) ? "1" : "0.25";
           console.log(
        heroi.nome,
        heroisResgatados.includes(heroi.nome)
        );

        area.innerHTML +=
        `
        <img
            src="${heroi.img}"
            title="${heroi.nome}"
            style="
                width:60px;
                margin:5px;
                opacity:${opacidade};
                border-radius:10px;
            ">
        `;
    });
}

 
// =====================
// ATUALIZAR MAPA
// =====================

function atualizarMapa() {

    document.querySelectorAll(".stage")
    .forEach(fase => {

        fase.classList.remove("active");
        fase.classList.remove("completed");

    });

    let destino = "fase1";

    if (acertos < 20) {

    faseAtual = 1;
    destino = "fase1";

} else if (acertos < 30) {

    faseAtual = 2;
    destino = "fase2";

} else if (acertos < 35) {

    faseAtual = 3;
    destino = "fase3";

} else if (acertos < 40) {

    faseAtual = 4;
    destino = "fase4";

} else {

    faseAtual = 5;
    destino = "fase5";

    document.getElementById("bossSection")
        .style.display = "block";
atualizarBoss();


    document.getElementById("storyText").innerHTML =
"👹 ENFRENTE O QUEBRA-TUDO!<br><br>" +
"RESOLVA AS MULTIPLICAÇÕES PARA DERROTÁ-LO!";

    document.getElementById("bossSection")
        .scrollIntoView({
            behavior: "smooth"
        });
}

    document
        .getElementById(destino)
        .classList.add("active");
        if (faseAtual > 1)
    document.getElementById("fase1")
        .classList.add("completed");

if (faseAtual > 2)
    document.getElementById("fase2")
        .classList.add("completed");

if (faseAtual > 3)
    document.getElementById("fase3")
        .classList.add("completed");

if (faseAtual > 4)
    document.getElementById("fase4")
        .classList.add("completed");

    // Move avatar
    const avatarMapa =
        document.getElementById("playerMapAvatar");

    const fase =
        document.getElementById(destino);

    fase.prepend(avatarMapa);
}


// =====================
// ATUALIZAR BOSS
// =====================

function atualizarBoss() {

    console.log("Boss:", bossHP);

    const barra =
        document.getElementById("bossHP");

    const texto =

        document.getElementById("bossText");

    barra.style.width = bossHP + "%";

    texto.innerHTML =
        "VIDA DO QUEBRA-TUDO: " + bossHP;
}

// =====================
// EFEITO NO BOSS
// =====================

function efeitoBoss() {

    const boss =
        document.getElementById("bossImage");

    if (!boss) return;

    boss.style.filter = "brightness(2)";
    boss.style.transform = "translateX(-10px)";

    setTimeout(() => {
        boss.style.transform = "translateX(10px)";
    }, 50);

    setTimeout(() => {
        boss.style.transform = "translateX(-10px)";
    }, 100);

    setTimeout(() => {
        boss.style.transform = "translateX(10px)";
    }, 150);

    setTimeout(() => {
        boss.style.filter = "brightness(1)";
        boss.style.transform = "translateX(0)";
    }, 200);
}

//====================
// DANO BOSS
//====================

function mostrarDanoBoss() {

    const dano =
        document.getElementById("bossDamage");

    dano.innerHTML = "-10";

    dano.style.opacity = "1";
    dano.style.transform = "translateY(0)";

    setTimeout(() => {
        dano.style.opacity = "0";
        dano.style.transform = "translateY(-40px)";
    }, 100);
}

// =====================
// VIDA DO JOGADOR
// =====================

function atualizarVida() {

    document.getElementById("life").textContent =
        energia;
}

// =====================
// PONTOS
// =====================

function atualizarPontos() {

    document.getElementById("points").textContent = pontos;
}

// =====================
// INICIAR JOGO
// =====================

function iniciarJogo() {

    nomeJogador =
        document.getElementById("playerName").value.trim();

    if (nomeJogador === "") {
        alert("Digite seu nome.");
        return;
    }

    if (avatar === "") {
        alert("Escolha um avatar.");
        return;
    }

    document.getElementById("startScreen").style.display = "none";
    document.getElementById("gameScreen").style.display = "block";

    document.getElementById("playerInfo").innerHTML =
        avatar + " " + nomeJogador;

    atualizarInventario();
    atualizarPontos();
    atualizarHerois();
    atualizarGaleriaMedalhas();
    atualizarProgressoMestre();
    atualizarColecaoHerois();
    atualizarMapa();   // ← aqui

bossHP = 100;
document.getElementById("bossSection")
    .style.display = "none";

atualizarBoss();

    document.getElementById("storyText").innerHTML =
        "💥 O QUEBRA-TUDO INVADIU O MUNDO DAS FRAÇÕES!<br><br>" +
        "RESOLVA AS MULTIPLICAÇÕES E RESGATE OS HERÓIS!";

    gerarPergunta();
}


// =====================
// GERAR PERGUNTA
// =====================

function gerarPergunta() {

    const botoes = document.querySelectorAll(".answerBtn");

    // Limpa as cores da pergunta anterior
    botoes.forEach(btn => {

        btn.style.backgroundColor = "";
        btn.style.color = "";
        btn.style.border = "";
        btn.style.boxShadow = "";
        btn.style.transform = "";

    });

    let a;
    let b;

    if (nivelSelecionado === 1) {

        a = Math.floor(Math.random() * 4) + 2;
        b = Math.floor(Math.random() * 10) + 1;

    } else if (nivelSelecionado === 2) {

        a = Math.floor(Math.random() * 3) + 6;
        b = Math.floor(Math.random() * 10) + 1;

    } else {

        a = Math.floor(Math.random() * 4) + 9;
        b = Math.floor(Math.random() * 10) + 1;
    }

    respostaCorreta = a * b;

    document.getElementById("question").textContent =
        `Quanto é ${a} × ${b}?`;

    let alternativas = [respostaCorreta];

    while (alternativas.length < 4) {

        let falsa = Math.floor(Math.random() * 100) + 1;

        if (!alternativas.includes(falsa)) {
            alternativas.push(falsa);
        }
    }

    alternativas.sort(() => Math.random() - 0.5);

    botoes.forEach((btn, indice) => {

        btn.textContent = alternativas[indice];

        btn.onclick = function () {

            verificarResposta(
                Number(btn.textContent)
            );
        };
    });
}

// =====================
// VERIFICAR RESPOSTA
// =====================

function verificarResposta(valor) {

    const mensagem =
        document.getElementById("message");

    const botoes =
        document.querySelectorAll(".answerBtn");

    perguntasRespondidas++;

    if (valor === respostaCorreta) {

        tocarSom("acerto");

        acertos++;

        verificarHerois();

        atualizarMapa();

        // COMBO
        sequencia++;

        if (sequencia > melhorSequencia) {
            melhorSequencia = sequencia;
        }

        let bonus = 10;

        if (sequencia >= 3) {
            bonus = 20;
        }
        else if (sequencia >= 2) {
            bonus = 15;
        }

        pontos += bonus;

        atualizarPontos();

        
// DANO NO BOSS
if (faseAtual === 5) {

    bossHP -= 10;

    if (bossHP < 0) {
        bossHP = 0;
    }

    atualizarBoss();
    efeitoBoss();
    mostrarDanoBoss();

    if (bossHP <= 0) {
        tocarSom("vitoria");

        // Lista de conquistas
        conquistas = [];

        // Libertador de Fracterra
        if (heroisResgatados.length >= 4) {
            conquistas.push("🦸 LIBERTADOR DE FRACTERRA");
        }

        // Combo Lendário
        if (melhorSequencia >= 15) {
            conquistas.push("🔥 COMBO LENDÁRIO");
        }

        // Coração de Ferro
        if (energia === 5) {
            conquistas.push("❤️ CORAÇÃO DE FERRO");
        }

        // Herói Persistente
        if (energia === 1) {
            conquistas.push("💪 HERÓI PERSISTENTE");
        }

        // Guardião de Fracterra
        if (conquistas.length >= 4) {
            conquistas.push("👑 GUARDIÃO DE FRACTERRA");
        }
        // Estrela Dourada
        if (pontos >= 50000) {
            conquistas.push(
        "⭐ MESTRE DAS MULTIPLICAÇÕES"
    );
}

        let textoConquistas = "";

        if (conquistas.length > 0) {

            textoConquistas =
                "<br><br>🌟 CONQUISTAS DESBLOQUEADAS<br><br>" +
                conquistas.join("<br>");

        } else {

            textoConquistas =
                "<br><br>🌟 Continue explorando Fracterra...";
        }
// RECORDE

let mensagemRecorde = "";

if (pontos > recorde) {

    recorde = pontos;

    localStorage.setItem(
        "recordeFracterra",
        recorde
    );

    mensagemRecorde =
        "🎉 NOVO RECORDE!";
}
else {

    mensagemRecorde =
        "🏆 RECORDE PESSOAL: " +
        recorde;
}

// SOMA PONTOS ACUMULADOS

pontosAcumulados =
    pontosAcumulados + pontos;

localStorage.setItem(
    "pontosTotaisFracterra",
    pontosAcumulados
);
verificarEstrela();

//=========================
// MEDALHA DA PARTIDA
//=========================

let medalha = "";

if (pontos >= 10000) {

    medalha = "🥇 MEDALHA DE OURO";

    if (!medalhasColecao.includes("🥇")) {

        medalhasColecao.push("🥇");
    }

} else if (pontos >= 5000) {

    medalha = "🥈 MEDALHA DE PRATA";

    if (!medalhasColecao.includes("🥈")) {

        medalhasColecao.push("🥈");
    }

} else {

    medalha = "🥉 MEDALHA DE BRONZE";

    if (!medalhasColecao.includes("🥉")) {

        medalhasColecao.push("🥉");
    }
}

// Salva a coleção de medalhas
localStorage.setItem(
    "medalhasFracterra",
    JSON.stringify(medalhasColecao)
);

// Atualiza a galeria imediatamente
atualizarGaleriaMedalhas();
    



        // Esconde o Boss
        document.getElementById("bossSection")
            .style.display = "none";

        // Mensagem da vitória
        document.getElementById("victoryText").innerHTML =
        `
        🏆 PARABÉNS ${nomeJogador}!<br><br>

        👹 QUEBRA-TUDO FOI DERROTADO!<br><br>

        🏆 PONTOS: ${pontos}<br>

        ⭐ PONTOS ACUMULADOS: ${pontosAcumulados}<br>

        🔥 MELHOR COMBO: ${melhorSequencia}<br><br>

        📊 ESTATÍSTICAS DA AVENTURA<br><br>

✅ Acertos: ${acertos}<br>
❌ Erros: ${erros}<br>
🎯 Taxa de Acerto:
${acertos + erros > 0
 ? Math.round((acertos/(acertos+erros))*100) 
 : 0}%
<br><br>
${mensagemRecorde}<br><br>
${medalha}
${textoConquistas}
`;

let imagemFinal =
    document.getElementById(
        "imagemFinal"
    );

if (avatar === "🧑‍🔬") {

    imagemFinal.src =
        "img/final-pesquisadora.png";

}
else if (avatar === "🧗") {

    imagemFinal.src =
        "img/final-aventureiro.png";

}
else if (avatar === "🧭") {

    imagemFinal.src =
        "img/final-explorador.png";

}


        // Mostra tela de vitória
        document.getElementById("victoryScreen")
            .style.display = "block";

        return;
    }
}
ganharRecurso();
verificarHerois();
        
        mensagem.innerHTML =
            `🎉 ACERTOU! +${bonus} pontos 🔥 Combo: ${sequencia}`;

        botoes.forEach(btn => {

            if (
                Number(btn.textContent) === respostaCorreta
            ) {

                btn.style.backgroundColor =
                    "#00C853";

                btn.style.color =
                    "white";

                btn.style.border =
                    "3px solid white";

                btn.style.boxShadow =
                    "0 0 15px #00C853";
            }
        });

    } else {

         tocarSom("erro");

        erros++;

        // QUEBRA COMBO
        sequencia = 0;
        if (acertos > 0) {
    acertos--;
}

atualizarMapa();

        energia--;

        atualizarVida();

        atualizarInventario();

        pontos -= 2;

        if (pontos < 0) {
            pontos = 0;
        }

        atualizarPontos();

        mensagem.innerHTML =
            `❌ ERRADO! A RESPOSTA ERA ${respostaCorreta}`;

        if (energia <= 0) {

    mensagem.innerHTML =
        `💀 FIM DE JOGO!<br><br>

         🏆 PONTOS: ${pontos}<br>

         🔥 MELHOR COMBO: ${melhorSequencia}<br><br>

         <button onclick="reiniciarJogo()"
                 style="
                    padding:12px 20px;
                    font-size:18px;
                    border:none;
                    border-radius:12px;
                    background:#ff9800;
                    color:white;
                    cursor:pointer;
                 ">
            🔄 JOGAR NOVAMENTE
         </button>`;

    return;
}

        botoes.forEach(btn => {

            if (
                Number(btn.textContent) === respostaCorreta
            ) {

                btn.style.backgroundColor =
                    "#00C853";

                btn.style.color =
                    "white";

                btn.style.border =
                    "3px solid white";

                btn.style.boxShadow =


                    "0 0 15px #00C853";
            }

            if (
                Number(btn.textContent) === valor
            ) {

                btn.style.backgroundColor =
                    "#D50000";

                btn.style.color =
                    "white";

                btn.style.border =
                    "3px solid white";

                btn.style.boxShadow =
                    "0 0 15px #D50000";
            }
        });
    }

    setTimeout(() => {

        mensagem.innerHTML = "";

        gerarPergunta();

    }, 1500);
}

// =====================
// RESPOSTA ERRADA
// =====================
function reiniciarJogo() {
    location.reload();
}

function reiniciarJogo() {

    location.reload();
}

atualizarGaleriaMedalhas();
atualizarProgressoMestre();
atualizarColecaoHerois(); 

//=========================
// VERIFICAR ESTRELA
//=========================

function verificarEstrela() {

    if (pontosAcumulados >= 50000) {

        if (!medalhasColecao.includes("🌟")) {

            medalhasColecao.push("🌟");

            localStorage.setItem(
                "medalhasFracterra",
                JSON.stringify(
                    medalhasColecao
                )
            );
        }

        atualizarGaleriaMedalhas();
    }
}

 
//========================
// GALERIA DE MEDALHAS
//========================

function atualizarGaleriaMedalhas() {

    let galeria =
        document.getElementById(
            "colecaoMedalhas"
        );

    if (medalhasColecao.length === 0) {

        galeria.innerHTML =
            "Nenhuma medalha conquistada";

        return;
    }

    galeria.innerHTML =
        medalhasColecao.join(" ");

    if (medalhasColecao.includes("🌟")) {

        galeria.innerHTML +=
            "<br><br>👑 MESTRE DAS MULTIPLICAÇÕES";
    }
}
atualizarGaleriaMedalhas();


function resetarDados() {

    localStorage.clear();

    alert("Dados apagados!");

    location.reload();
}


function reiniciarJogo() {

    location.reload();
}

if ("serviceWorker" in navigator) {


navigator.serviceWorker
    .register("service-worker.js")

    .then(() => {

        console.log("Service Worker registrado!");

    })

    .catch(erro => {

        console.log(
            "Erro ao registrar:",
            erro
        );

    });


}
