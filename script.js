// Selecionando os elementos da interface
const tempSlider = document.getElementById('tempSlider');
const umidArSlider = document.getElementById('umidArSlider');
const umidSoloSlider = document.getElementById('umidSoloSlider');

const tempValor = document.getElementById('tempValor');
const umidArValor = document.getElementById('umidArValor');
const umidSoloValor = document.getElementById('umidSoloValor');

const statusTexto = document.getElementById('statusTexto');
const plantaEmoji = document.getElementById('plantaEmoji');

// Função principal de atualização
function atualizarSimulador() {
    // 1. Pega os valores atuais dos inputs
    let t = parseFloat(tempSlider.value);
    let ua = parseFloat(umidArSlider.value);
    let us = parseFloat(umidSoloSlider.value);

    // 2. Atualiza os números na tela
    tempValor.innerText = t + "°C";
    umidArValor.innerText = ua + "%";
    umidSoloValor.innerText = us + "%";

    // 3. Lógica de Equilíbrio (Sustentabilidade e Produção)
    let mensagem = "";
    let saude = "boa"; // boa, alerta, critica

    // Regras de negócio para a Soja
    if (t > 35 || t < 10 || us < 30) {
        mensagem = "Condições Críticas! A planta está morrendo. Verifique o solo e a temperatura.";
        saude = "critica";
        plantaEmoji.innerText = "🥀";
    } 
    else if (t >= 20 && t <= 30 && us >= 60 && us <= 80) {
        mensagem = "Equilíbrio Perfeito! Produção forte e uso sustentável de recursos. 🌱✨";
        saude = "boa";
        plantaEmoji.innerText = "🌿";
    } 
    else {
        mensagem = "Atenção: Condições fora do ideal. O crescimento será lento.";
        saude = "alerta";
        plantaEmoji.innerText = "🍃";
    }

    // 4. Aplicar feedback visual no texto
    statusTexto.innerText = mensagem;
    aplicarEstilo(saude);
}

function aplicarEstilo(estado) {
    statusTexto.style.padding = "10px";
    statusTexto.style.borderRadius = "5px";
    
    if (estado === "boa") {
        statusTexto.style.backgroundColor = "#d4edda";
        statusTexto.style.color = "#155724";
    } else if (estado === "alerta") {
        statusTexto.style.backgroundColor = "#fff3cd";
        statusTexto.style.color = "#856404";
    } else {
        statusTexto.style.backgroundColor = "#f8d7da";
        statusTexto.style.color = "#721c24";
    }
}

// Ouvir as mudanças nos sliders
tempSlider.addEventListener('input', atualizarSimulador);
umidArSlider.addEventListener('input', atualizarSimulador);
umidSoloSlider.addEventListener('input', atualizarSimulador);

// Iniciar o simulador com os valores padrão
atualizarSimulador();