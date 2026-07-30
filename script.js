// ABRIR E FECHAR PAINEL
function toggleA11yPanel() {
    const panel = document.getElementById('a11yPanel');
    panel.classList.toggle('active');
}

// FAIXA DE LEITURA (TDAH)
const readingGuide = document.getElementById('reading-guide');

function toggleTDAHMode(enable) {
    if (enable) {
        readingGuide.style.display = 'block';
        document.addEventListener('mousemove', moveReadingGuide);
    } else {
        readingGuide.style.display = 'none';
        document.removeEventListener('mousemove', moveReadingGuide);
    }
}

function moveReadingGuide(e) {
    readingGuide.style.top = (e.clientY - 20) + 'px';
}

// MODO DALTONISMO
function toggleColorblindMode(enable) {
    const selector = document.getElementById('colorblind-selector-container');
    if (enable) {
        selector.style.display = 'block';
        changeColorblindType(document.getElementById('colorblind-type').value);
    } else {
        selector.style.display = 'none';
        document.body.classList.remove('colorblind-protanopia', 'colorblind-deuteranopia', 'colorblind-tritanopia');
    }
}

function changeColorblindType(type) {
    document.body.classList.remove('colorblind-protanopia', 'colorblind-deuteranopia', 'colorblind-tritanopia');
    document.body.classList.add('colorblind-' + type);
}

// MODO BAIXA VISÃO / ALTO CONTRASTE
function toggleLowVision(enable) {
    if (enable) {
        document.body.classList.add('high-contrast');
        document.body.style.fontSize = '115%';
    } else {
        document.body.classList.remove('high-contrast');
        document.body.style.fontSize = '100%';
    }
}

// MODO NAVEGAÇÃO POR TECLADO
function toggleBlindMode(enable) {
    if (enable) {
        document.querySelectorAll('a, button, input, select').forEach(el => {
            el.style.outline = '3px solid #ff7700';
        });
    } else {
        document.querySelectorAll('a, button, input, select').forEach(el => {
            el.style.outline = '';
        });
    }
}

// CONTROLE DE FONTE
let currentSize = 100;

function changeFontSize(delta) {
    currentSize += delta * 10;
    if(currentSize < 80) currentSize = 80;
    if(currentSize > 140) currentSize = 140;
    document.body.style.fontSize = currentSize + '%';
}

function resetFontSize() {
    currentSize = 100;
    document.body.style.fontSize = '100%';
}

// RESTAURAR CONFIGURAÇÕES
function resetAllA11y() {
    document.getElementById('toggle-tdah').checked = false;
    document.getElementById('toggle-colorblind').checked = false;
    document.getElementById('toggle-lowvision').checked = false;
    document.getElementById('toggle-blind').checked = false;
    
    toggleTDAHMode(false);
    toggleColorblindMode(false);
    toggleLowVision(false);
    toggleBlindMode(false);
    resetFontSize();
}