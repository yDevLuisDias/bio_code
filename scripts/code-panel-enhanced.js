/**
 * Módulo de Melhorias do Painel de Código (Code Panel Enhanced)
 * - Syntax Highlighting leve
 * - Sugestões de autocomplete
 * - Botão "Ver Exemplo"
 * - Contador de tentativas
 * - Feedback em tempo real
 */

const CodePanelEnhanced = (() => {
  let attemptCount = 0;
  let hintRevealed = false;
  let availableFunctions = [];
  let keywordRegex = /\b(if|else|for|while|let|const|var|function|return|true|false)\b/gi;
  let stringRegex = /"([^"]*)"|'([^']*)'/g;
  let numberRegex = /\b\d+\b/g;

  // Inicializar o painel melhorado
  function init() {
    setupCodeInput();
    setupHintButton();
    setupFunctionHints();
  }

  // Configurar textarea com syntax highlighting base
  function setupCodeInput() {
    const input = document.getElementById('code-input');
    if (!input) return;

    // Listener para validação em tempo real (debounced)
    let timeout;
    input.addEventListener('input', () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        updateLiveValidation();
      }, 500);
    });

    // Carregar dica visualmente ao abrir
    input.addEventListener('focus', () => {
      if (!hintRevealed && attemptCount === 0) {
        displayHintButton();
      }
    });
  }

  // Botão "Ver Exemplo" — carregar o hint no editor
  function setupHintButton() {
    const panel = document.getElementById('code-panel');
    if (!panel) return;

    // Criar botão se não existir
    let hintBtn = document.getElementById('hint-button');
    if (!hintBtn) {
      hintBtn = document.createElement('button');
      hintBtn.id = 'hint-button';
      hintBtn.textContent = '💡 Ver Exemplo';
      hintBtn.className = 'hint-btn';
      hintBtn.style.display = 'none';
      panel.insertBefore(hintBtn, document.getElementById('execute-code'));
      
      hintBtn.addEventListener('click', () => {
        const level = gameState?.currentLevel;
        if (level && level.codeHint) {
          document.getElementById('code-input').value = level.codeHint.trim();
          hintRevealed = true;
          hintBtn.style.display = 'none';
          updateLiveValidation();
        }
      });
    }
    return hintBtn;
  }

  function displayHintButton() {
    const btn = document.getElementById('hint-button');
    if (btn) btn.style.display = 'inline-block';
  }

  // Atualizar validação em tempo real
  function updateLiveValidation() {
    const input = document.getElementById('code-input');
    const feedback = document.getElementById('code-feedback');
    if (!input || !feedback) return;

    const level = gameState?.currentLevel;
    if (!level || !level.expectedPatterns) return;

    const patterns = level.expectedPatterns;
    const code = input.value;
    const missing = [];

    for (const p of patterns) {
      try {
        const re = new RegExp(p, 'i');
        if (!re.test(code)) missing.push(p);
      } catch (e) {
        if (!code.toLowerCase().includes(String(p).toLowerCase())) missing.push(p);
      }
    }

    const mode = level.validatorMode || 'all';
    const isValid = (mode === 'all' && missing.length === 0) || 
                    (mode === 'any' && missing.length < patterns.length);

    if (code.length === 0) {
      feedback.textContent = '';
      feedback.className = 'code-feedback';
    } else if (isValid) {
      feedback.textContent = '✅ Código válido! Clique em Executar.';
      feedback.className = 'code-feedback correct-preview';
    } else {
      const missing_display = missing.slice(0, 2).join(', ');
      feedback.textContent = `ℹ️ Faltam: ${missing_display}...`;
      feedback.className = 'code-feedback warning-preview';
    }
  }

  // Sugestões de funções disponíveis
  function setupFunctionHints() {
    const level = gameState?.currentLevel;
    if (!level) return;

    // Funções globais padrão
    availableFunctions = [
      { name: 'limparRio()', desc: 'Limpa toda a água do rio', level: 'level1' },
      { name: 'apagarFoco()', desc: 'Apaga um foco de incêndio', level: 'level2' },
      { name: 'apagarFocoAll()', desc: 'Apaga todos os focos', level: 'level2' },
      { name: 'aplicarPolitica()', desc: 'Aplica política de energia limpa', level: 'level3' }
    ];

    // Mostrar funções disponíveis no feedback se vazio
    const input = document.getElementById('code-input');
    if (!input) return;

    input.addEventListener('keydown', (e) => {
      // Mostrar autocomplete com Ctrl+Space
      if (e.ctrlKey && e.code === 'Space') {
        e.preventDefault();
        displayAutocompleteSuggestions();
      }
    });
  }

  function displayAutocompleteSuggestions() {
    const input = document.getElementById('code-input');
    const feedback = document.getElementById('code-feedback');
    if (!input || !feedback) return;

    const level = gameState?.currentLevel;
    const available = availableFunctions.filter(f => !level || f.level === level.id || f.level === undefined);

    let html = '📚 <strong>Funções Disponíveis:</strong><br>';
    available.forEach(f => {
      html += `<div style="margin:0.3rem 0; font-size:0.7rem;">
        <code>${f.name}</code> — ${f.desc}
      </div>`;
    });

    feedback.innerHTML = html;
    feedback.className = 'code-feedback suggestions';
  }

  // Atualizar contador de tentativas
  function recordAttempt(isCorrect) {
    attemptCount++;
    const feedback = document.getElementById('code-feedback');
    if (feedback && !isCorrect) {
      feedback.textContent = `❌ Tentativa ${attemptCount}. ${attemptCount >= 3 ? '💡 Dica: use a tecla Ctrl+Space para ver funções disponíveis.' : 'Tente novamente!'}`;
    }
  }

  // Reset ao abrir painel
  function resetOnOpen() {
    attemptCount = 0;
    hintRevealed = false;
  }

  // Público
  return {
    init,
    recordAttempt,
    resetOnOpen,
    displayAutocompleteSuggestions
  };
})();

// Inicializar quando a página carrega
window.addEventListener('load', () => {
  setTimeout(() => CodePanelEnhanced.init(), 100);
});
