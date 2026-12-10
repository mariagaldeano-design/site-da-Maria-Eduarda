// 1. Funcionalidade de Modo Escuro / Claro
const btnTema = document.getElementById('btn-tema');
const body = document.body;

btnTema.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        btnTema.textContent = '☀️ Modo Claro';
    } else {
        btnTema.textContent = '🌙 Modo Escuro';
    }
});

// 2. Gerador de Dicas e Curiosidades sobre TI Verde
const dicas = [
    "🌍 O Brasil é o 5º maior gerador de lixo eletrônico do mundo, mas menos de 3% desse material é reciclado corretamente.",
    "🔋 Ativar o modo de suspensão no computador durante pausas pode reduzir o consumo de energia do aparelho em até 70%.",
    "☁️ Migrar servidores físicos locais para grandes provedores em nuvem pode reduzir as emissões de carbono de TI em até 84%.",
    "📱 Antes de trocar de smartphone ou notebook, avalie se um upgrade de memória (RAM/SSD) ou reparo resolve o problema.",
    "♻️ Baterias e placas eletrônicas contêm chumbo, mercúrio e cádmio, que contaminam lençóis freáticos se jogados no lixo comum.",
    "🌑 Usar o Modo Escuro em telas OLED/AMOLED economiza energia e aumenta a vida útil da bateria dos dispositivos."
];

const btnDica = document.getElementById('btn-dica');
const textoDica = document.getElementById('texto-dica');
let indiceAtual = -1;

btnDica.addEventListener('click', () => {
    let novoIndice;
    // Garante que não repita a mesma dica seguida
    do {
        novoIndice = Math.floor(Math.random() * dicas.length);
    } while (novoIndice === indiceAtual);

    indiceAtual = novoIndice;
    textoDica.textContent = dicas[indiceAtual];
});