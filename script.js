function simular() {
    // 1. Pegando os valores que o usuário selecionou nos sliders
    const temp = parseInt(document.getElementById('temp').value);
    const umidAr = parseInt(document.getElementById('umidAr').value);
    const umidSolo = parseInt(document.getElementById('umidSolo').value);

    // 2. Atualizando os números na tela em tempo real
    document.getElementById('valTemp').innerText = temp + "°C";
    document.getElementById('valUmidAr').innerText = umidAr + "%";
    document.getElementById('valUmidSolo').innerText = umidSolo + "%";

    // 3. Selecionando os elementos visuais para modificá-los
    const estufa = document.getElementById('estufa');
    const msg = document.getElementById('mensagem-sustentavel');

    // 4. Lógica de Cruzamento de Dados (Regras de Sustentabilidade e Produção)
    
    // Condição 1: Extremo Calor ou Seca (Grave)
    if (temp > 35 || umidSolo < 30) {
        estufa.style.backgroundColor = "#ffebee"; // Vermelho suave
        estufa.style.color = "#c62828";
        estufa.innerText = "🍂 Estresse Hídrico / Térmico";
        
        msg.style.backgroundColor = "#ffebee";
        msg.style.color = "#c62828";
        msg.innerText = "ALERTA SINDICAL: A combinação de calor excessivo ou solo seco está murchando a soja. É necessário acionar a irrigação automatizada de precisão para salvar a safra sem desperdiçar água.";
    } 
    
    // Condição 2: Excesso de água (Encharcamento)
    else if (umidSolo > 80) {
        estufa.style.backgroundColor = "#e3f2fd"; // Azul suave
        estufa.style.color = "#1565c0";
        estufa.innerText = "🌧️ Solo Encharcado";
        
        msg.style.backgroundColor = "#e3f2fd";
        msg.style.color = "#1565c0";
        msg.innerText = "DESPERDÍCIO DE RECURSOS: Muita água no solo apodrece as raízes da soja e gasta energia elétrica desnecessária com bombas d'água. Reduza a irrigação.";
    } 
    
    // Condição 3: Muito Frio ou Umidade do Ar errada (Crescimento lento)
    else if (temp < 18 || umidAr < 40) {
        estufa.style.backgroundColor = "#fffde7"; // Amarelo suave
        estufa.style.color = "#f57f17";
        estufa.innerText = "🐢 Crescimento Desacelerado";
        
        msg.style.backgroundColor = "#fffde7";
        msg.style.color = "#f57f17";
        msg.innerText = "ATENÇÃO: A soja se desenvolve melhor em climas tropicais. Baixas temperaturas ou ar muito seco reduzem o ritmo da fotossíntese. Monitore o fechamento das cortinas da estufa.";
    } 
    
    // Condição 4: Equilíbrio Perfeito (Sustentável)
    else {
        estufa.style.backgroundColor = "#e8f5e9"; // Verde suave
        estufa.style.color = "#2e7d32";
        estufa.innerText = "🌱 Safra Forte e Sustentável";
        
        msg.style.backgroundColor = "#d4edda";
        msg.style.color = "#155724";
        msg.innerText = "PARABÉNS! Clima em perfeito equilíbrio. Uso otimizado de recursos hídricos e controle térmico eficiente. Isso reflete o Agro Forte: produzir o máximo poupando o meio ambiente.";
    }
}