const botoes = document.querySelectorAll("button");

        botoes.forEach(botao => {
            botao.addEventListener("click", () => {
                let texto = botao.querySelector("span");
                texto.textContent = Number(texto.textContent) + 1;
            });
        });
    