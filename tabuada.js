const numeroInput = document.getElementById('numero');
const gerarBtn = document.getElementById('gerar');
const limparBtn = document.getElementById('limpar');
const resultadoDiv = document.getElementById('resultado');

function gerarTabuada() {
    const val = numeroInput.value.trim();

    if (val === '') {
        alert('Digite um número para gerar a tabuada.');
        return;
    }

    const n = Number(val);

    if (Number.isNaN(n)) {
        alert('Digite um número válido.');
        return;
    }

    let html = `<h2>Tabuada do ${n}</h2><ul>`;

    for (let i = 1; i <= 10; i++) {
        html += `<li>${n} × ${i} = <strong>${n * i}</strong></li>`;
    }

    html += "</ul>";

    resultadoDiv.innerHTML = html;
}

function limparTabuada() {
    resultadoDiv.innerHTML = "";
    numeroInput.value = "";
    numeroInput.focus();
}

// Eventos
gerarBtn.addEventListener('click', gerarTabuada);
limparBtn.addEventListener('click', limparTabuada);

// Permitir Enter
numeroInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') gerarTabuada();
});
