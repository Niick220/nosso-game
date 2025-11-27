let numeroSecreto = Math.floor(Math.random() * 100) + 1;  // Número entre 1 e 100
let tentativas = 0;

function verificarPalpite() {
    const palpite = parseInt(document.getElementById('guessInput').value);
    const feedback = document.getElementById('feedback');
    const resetBtn = document.getElementById('resetBtn');

    tentativas++;

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        feedback.textContent = "Por favor, insira um número entre 1 e 100!";
        feedback.style.color = "red";
        return;
    }

    if (palpite < numeroSecreto) {
        feedback.textContent = "Está frio! Tente um número maior.";
        feedback.style.color = "blue";
    } else if (palpite > numeroSecreto) {
        feedback.textContent = "Está quente demais! Tente um número menor.";
        feedback.style.color = "blue";
    } else {
        feedback.textContent = `Parabéns! Você acertou o número secreto ${numeroSecreto} em ${tentativas} tentativas!`;
        feedback.style.color = "green";
        feedback.style.fontWeight = "bold";
        mostrarExplosaoDeConfetes();
        resetBtn.style.display = "block";
    }
}

function mostrarExplosaoDeConfetes() {
    // Adicionar explosão de confetes simples (pode ser melhorado com animações)
    for (let i = 0; i < 10; i++) {
        const confete = document.createElement('div');
        confete.style.position = 'absolute';
        confete.style.top = `${Math.random() * 100}%`;
        confete.style.left = `${Math.random() * 100}%`;
        confete.style.width = '10px';
        confete.style.height = '10px';
        confete.style.backgroundColor = 'gold';
        confete.style.borderRadius = '50%';
        document.body.appendChild(confete);

        setTimeout(() => {
            confete.remove();
        }, 1000); // Confetes desaparecem após 1 segundo
    }
}

function resetarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;
    document.getElementById('guessInput').value = '';
    document.getElementById('feedback').textContent = '';
    document.getElementById('resetBtn').style.display = "none";
}
