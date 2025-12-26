/* ===============================
   FUNÇÃO DE TROCA DE TELAS
================================ */
function trocar(atual, prox) {
  document.getElementById(atual).classList.remove("ativa");
  document.getElementById(prox).classList.add("ativa");
}

/* =====================================================
   FASE 1 — PUZZLE LIVRE + EASTER EGG REAL
===================================================== */

// sequência secreta
const segredoSeq = [1, 9, 0, 3];
let progressoSegredo = 0;

// controle do jogo normal
const clicados = new Set();

// números livres (NADA bloqueado)
const nums = [0,1,2,3,4,5,6,7,8,9].sort(() => Math.random() - 0.5);
const puzzle = document.getElementById("puzzle");

nums.forEach(n => {
  const d = document.createElement("div");
  d.className = "peca";
  d.innerText = n;

  d.addEventListener("click", () => {

    /* 🥚 EASTER EGG (100% independente do jogo) */
    if (n === segredoSeq[progressoSegredo]) {
      progressoSegredo++;
      if (progressoSegredo === segredoSeq.length) {
        trocar("fase1", "telaSecreta");
        progressoSegredo = 0;
        return;
      }
    } else {
      progressoSegredo = 0;
    }

    /* 🎮 JOGO NORMAL — QUALQUER NÚMERO */
    if (!clicados.has(n)) {
      clicados.add(n);
      d.style.opacity = "0.3";
    }

    // Avança quando QUALQUER 9 números forem clicados
    if (clicados.size === 9) {
      trocar("fase1", "fase2");
    }
  });

  puzzle.appendChild(d);
});

/* =====================================================
   FASE 2 — CERTO / ERRADO (SEM ENTREGAR RESPOSTA)
===================================================== */

const perguntas = [
  "Você tá sempre certa?",
  "Você acha que isso foi feito sem carinho?",
  "Dá pra imaginar um futuro a partir disso?"
];

let pAtual = 0;
document.getElementById("pergunta").innerText = perguntas[pAtual];

function responder(_) {
  // qualquer resposta avança, reação é psicológica
  pAtual++;
  if (pAtual >= perguntas.length) {
    trocar("fase2", "fase3");
    moverBola();
  } else {
    document.getElementById("pergunta").innerText = perguntas[pAtual];
  }
}

/* =====================================================
   FASE 3 — BOLINHA (MOBILE OK)
===================================================== */

let clicks = 0;
const bola = document.getElementById("bola");

function moverBola() {
  bola.style.left = Math.random() * (window.innerWidth - 70) + "px";
  bola.style.top = Math.random() * (window.innerHeight - 70) + "px";
}

bola.addEventListener("click", () => {
  clicks++;
  document.getElementById("cliques").innerText = clicks;
  moverBola();
  if (clicks >= 5) {
    trocar("fase3", "fase4");
  }
});

// movimento lento automático
setInterval(() => {
  if (document.getElementById("fase3").classList.contains("ativa")) {
    moverBola();
  }
}, 1400);

/* =====================================================
   FASE 4 — ADIVINHA (SEM ENTREGAR A RESPOSTA)
===================================================== */

const dicas = [
  "Não é uma coisa",
  "É sobre duas pessoas",
  "Começou com um namoro",
  "Tem um final que a gente imagina junto"
];

let dicaAtual = 0;
document.getElementById("dica").innerText = dicas[dicaAtual];

function verificarResposta() {
  const r = document.getElementById("resposta").value.toLowerCase();

  if (r.includes("casamento")) {
    trocar("fase4", "fase5");
  } else {
    dicaAtual = Math.min(dicaAtual + 1, dicas.length - 1);
    document.getElementById("dica").innerText = dicas[dicaAtual];
  }
}

/* =====================================================
   FASE 5 — NOMES (NÃO EXPLÍCITO)
===================================================== */

function verificarNomes() {
  const n = document.getElementById("nomes").value.toLowerCase();

  if (n.includes("mavie") && n.includes("neymar")) {
    trocar("fase5", "final");
  }
}