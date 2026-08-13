// ================================
// BOTÃO "NOSSA HISTÓRIA"
// ================================

// ================================
// BOTÃO "NOSSA HISTÓRIA" + MÚSICA
// ================================

const botao = document.getElementById("btnComecar");
const musica = document.getElementById("musicaFundo");

if (botao) {

    botao.addEventListener("click", function () {

        // ==========================
        // INICIA A MÚSICA
        // ==========================

        if (musica && musica.paused) {

            // Começa praticamente sem volume
            musica.volume = 0.01;

            musica.play()
                .then(function () {

                    // Volume final: 35%
                    const volumeFinal = 0.35;

                    // Duração do fade: 3 segundos
                    const duracaoFade = 3000;

                    // Atualiza a cada 100ms
                    const intervalo = 100;

                    const quantidadePassos =
                        duracaoFade / intervalo;

                    const aumento =
                        volumeFinal / quantidadePassos;

                    const fade = setInterval(function () {

                        if (
                            musica.volume + aumento
                            < volumeFinal
                        ) {

                            musica.volume += aumento;

                        } else {

                            musica.volume = volumeFinal;

                            clearInterval(fade);

                        }

                    }, intervalo);

                })
                .catch(function (erro) {

                    console.log(
                        "Não foi possível iniciar a música:",
                        erro
                    );

                });

        }


        // ==========================
        // VAI PARA NOSSA HISTÓRIA
        // ==========================

        const historia =
            document.getElementById("historia");

        if (historia) {

            historia.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

};


// ================================
// CONTADOR DO NAMORO
// Início: 30/08/2025
// ================================

const dataInicio = new Date(2025, 7, 30, 0, 0, 0);

function atualizarContador() {

    const agora = new Date();

    const diferenca = agora.getTime() - dataInicio.getTime();

    const totalSegundos = Math.floor(diferenca / 1000);

    const dias = Math.floor(totalSegundos / 86400);

    const horas = Math.floor(
        (totalSegundos % 86400) / 3600
    );

    const minutos = Math.floor(
        (totalSegundos % 3600) / 60
    );

    const segundos = totalSegundos % 60;


    const elementoDias = document.getElementById("dias");
    const elementoHoras = document.getElementById("horas");
    const elementoMinutos = document.getElementById("minutos");
    const elementoSegundos = document.getElementById("segundos");


    if (
        elementoDias &&
        elementoHoras &&
        elementoMinutos &&
        elementoSegundos
    ) {

        elementoDias.textContent = dias;
        elementoHoras.textContent = horas;
        elementoMinutos.textContent = minutos;
        elementoSegundos.textContent = segundos;

    }
}


// Executa imediatamente
atualizarContador();


// Atualiza a cada segundo
setInterval(atualizarContador, 1000);

// ================================
// ANIMAÇÃO DOS CARTÕES
// ================================

const cards = document.querySelectorAll(".motivo-card");

const observador = new IntersectionObserver(
    function (entradas) {

        entradas.forEach(function (entrada) {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("aparecer");

            }

        });

    },
    {
        threshold: 0.2
    }
);

cards.forEach(function (card) {

    observador.observe(card);

});

// ================================
// CARTA FINAL
// ================================

const btnCarta = document.getElementById("btnCarta");

const cartaContainer =
    document.getElementById("cartaContainer");

btnCarta.addEventListener("click", function () {

    cartaContainer.classList.toggle("aberta");


    if (cartaContainer.classList.contains("aberta")) {

        btnCarta.textContent = "Minha carta para você ❤️";

        setTimeout(function () {

            cartaContainer.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 300);

    } else {

        btnCarta.textContent = "Abrir minha carta ❤️";

    }

});

// ================================
// CORAÇÕES FLUTUANTES
// ================================

const areaCoracoes = document.getElementById("coracoes");

function criarCoracao() {

    const coracao = document.createElement("span");

    coracao.classList.add("coracao-flutuante");

    coracao.textContent = "❤️";

    coracao.style.left =
        Math.random() * 100 + "vw";

    coracao.style.fontSize =
        Math.random() * 15 + 12 + "px";

    coracao.style.animationDuration =
        Math.random() * 4 + 6 + "s";

    areaCoracoes.appendChild(coracao);

    setTimeout(function () {

        coracao.remove();

    }, 10000);
}

setInterval(criarCoracao, 1200);