// Seleciona elementos do formulário
const form = document.querySelector("form")
const erro = document.getElementById("erro");
const numerosDiv = document.getElementById("numeros");

form.onsubmit = (event) => {
    // cancela o submit padrão
    event.preventDefault(); 

    // Limpa os campos 
    erro.textContent = "";
    numerosDiv.innerHTML = "";

    // pega os calores para calcular
    const qtd = Number(document.getElementById("qtd").value);
    const min = Number(document.getElementById("min").value);
    const max = Number(document.getElementById("max").value);
    const naoRepetir = document.getElementById("naoRepetir").checked;

    // Validações 
    if (!qtd || min === "" || max === "") {
        erro.textContent = "Preencha todos os campos.";
        return;
    }

    if (max <= min) {
        erro.textContent = "O valor máximo deve ser maior que o mínimo.";
        return;
    }

    const intervalo = max - min + 1;

    if (naoRepetir && qtd > intervalo) {
        erro.textContent =
            "A quantidade não pode ser maior que o intervalo quando não repetir.";
        return;
    }

    // vetor de sorteados
    let sorteados = [];

    // sorteia números até que o vetor tenha a quantidade de itens escolhida pelo usuário
    while (sorteados.length < qtd) {
        // sorteia o número
        const numero = Math.floor(Math.random() * intervalo) + min;

        // verifica se esta selecionado para repetir ou não
        if (naoRepetir) {
            // se não for pra repetir verifica se  numero existe no vetor para adiciona-lo apenas se não existir
            if (!sorteados.includes(numero)) {
                sorteados.push(numero);
            }
        } else {
            // se puder repetir adiciona normalmente o novo numero
            sorteados.push(numero);
        }
    }

    // Exibição com animação 
    sorteados.forEach((num, index) => {
        setTimeout(() => {
            const el = document.createElement("div");
            el.classList.add("numero");
            el.textContent = num;
            numerosDiv.appendChild(el);
        }, index * 150);
    });
};
