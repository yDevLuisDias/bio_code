#!/usr/bin/env node

/**
 * Script de Teste Automatizado - BioCode v2.0
 * Valida funcionalidades principais do jogo
 */

const fs = require('fs');
const path = require('path');

// Cores para output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m'
};

const log = {
  success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
  info: (msg) => console.log(`${colors.cyan}ℹ${colors.reset} ${msg}`),
  warn: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
  title: (msg) => console.log(`\n${colors.bold}${colors.cyan}${msg}${colors.reset}\n`)
};

let passedTests = 0;
let failedTests = 0;

function testFile(filePath, description) {
  const fullPath = path.join(__dirname, filePath);
  try {
    if (fs.existsSync(fullPath)) {
      log.success(`${description} — ${filePath}`);
      passedTests++;
      return true;
    } else {
      log.error(`${description} — ${filePath} (não encontrado)`);
      failedTests++;
      return false;
    }
  } catch (e) {
    log.error(`${description} — ${filePath} (erro: ${e.message})`);
    failedTests++;
    return false;
  }
}

function testContent(filePath, pattern, description) {
  const fullPath = path.join(__dirname, filePath);
  try {
    const content = fs.readFileSync(fullPath, 'utf8');
    if (typeof pattern === 'string' ? content.includes(pattern) : pattern.test(content)) {
      log.success(`${description}`);
      passedTests++;
      return true;
    } else {
      log.error(`${description} (padrão não encontrado)`);
      failedTests++;
      return false;
    }
  } catch (e) {
    log.error(`${description} (erro: ${e.message})`);
    failedTests++;
    return false;
  }
}

// ==================== TESTES ====================

log.title('🎮 BioCode v2.0 — Teste Automatizado');

log.title('1️⃣  Verificando Estrutura de Arquivos');
testFile('index.html', 'Página principal');
testFile('style/main.css', 'Estilos');
testFile('scripts/main.js', 'Motor do jogo');
testFile('scripts/level1_belem.js', 'Nível 1 - Belém');
testFile('scripts/level2_amazonia.js', 'Nível 2 - Amazônia');
testFile('scripts/level3_saopaulo.js', 'Nível 3 - São Paulo');
testFile('README.md', 'Documentação');
testFile('MUDANCAS_V2.md', 'Changelog v2.0');

log.title('2️⃣  Verificando Assets SVG');
testFile('assets/images/player.svg', 'Player sprite');
testFile('assets/images/ground.svg', 'Ground texture');
testFile('assets/images/water.svg', 'Water texture');
testFile('assets/images/special.svg', 'Special zones');
testFile('assets/images/building.svg', 'Building');
testFile('assets/images/tree.svg', 'Tree');
testFile('assets/images/roof.svg', 'Roof');
testFile('assets/images/asphalt.svg', 'Asphalt');
testFile('assets/images/car_blue.svg', 'Car Blue');
testFile('assets/images/car_green.svg', 'Car Green');

log.title('3️⃣  Verificando HTML — Elementos Essenciais');
testContent('index.html', 'id="game-canvas"', 'Canvas elemento');
testContent('index.html', 'id="code-panel"', 'Painel de código');
testContent('index.html', 'id="level-complete-modal"', 'Modal de conclusão');
testContent('index.html', 'id="player-xp"', 'HUD XP');
testContent('index.html', 'id="level-time"', 'HUD Tempo');
testContent('index.html', 'id="river-state"', 'HUD Rio');
testContent('index.html', 'id="forest-health"', 'HUD Floresta');
testContent('index.html', 'id="co2-level"', 'HUD CO₂');
testContent('index.html', 'id="level-score"', 'HUD Score');

log.title('4️⃣  Verificando CSS — Animações & Estilos');
testContent('style/main.css', /@keyframes slideUp/, 'Animação slideUp');
testContent('style/main.css', /@keyframes shake/, 'Animação shake');
testContent('style/main.css', /@keyframes glow/, 'Animação glow');
testContent('style/main.css', /@keyframes pulse/, 'Animação pulse');
testContent('style/main.css', /\.metric\.clean/, 'Classe .clean');
testContent('style/main.css', /\.metric\.danger/, 'Classe .danger');
testContent('style/main.css', /\.modal-content/, 'Estilos do modal');

log.title('5️⃣  Verificando main.js — Sistema de Jogo');
testContent('scripts/main.js', /gameState\.metrics/, 'Métricas do mundo');
testContent('scripts/main.js', /window\.limparRio/, 'Ação: limparRio');
testContent('scripts/main.js', /window\.apagarFoco/, 'Ação: apagarFoco');
testContent('scripts/main.js', /window\.apagarFocoAll/, 'Ação: apagarFocoAll');
testContent('scripts/main.js', /window\.aplicarPolitica/, 'Ação: aplicarPolitica');
testContent('scripts/main.js', /addEffect\(/, 'Sistema de efeitos');
testContent('scripts/main.js', /updateEffects/, 'Atualização de efeitos');
testContent('scripts/main.js', /drawEffects/, 'Desenho de efeitos');
testContent('scripts/main.js', /updateLevelTimer/, 'Contador de tempo');
testContent('scripts/main.js', /showLevelCompleteModal/, 'Modal de conclusão');
testContent('scripts/main.js', /runLevelActions/, 'Execução de ações RPG');
testContent('scripts/main.js', /validateCode/, 'Validação de código');

log.title('6️⃣  Verificando Nível 1 — Belém');
testContent('scripts/level1_belem.js', /id: "level1"/, 'ID do nível');
testContent('scripts/level1_belem.js', /name: "Belém"/, 'Nome do nível');
testContent('scripts/level1_belem.js', /expectedPatterns/, 'Padrões esperados');
testContent('scripts/level1_belem.js', /validatorMode: 'any'/, 'Modo validação (any)');
testContent('scripts/level1_belem.js', /limparRio/, 'Ação limparRio');
testContent('scripts/level1_belem.js', /🌍|🌊|💧/, 'Emojis na narrativa');
testContent('scripts/level1_belem.js', /storyText/, 'Texto da história');

log.title('7️⃣  Verificando Nível 2 — Amazônia');
testContent('scripts/level2_amazonia.js', /id: "level2"/, 'ID do nível');
testContent('scripts/level2_amazonia.js', /name: "Amazônia"/, 'Nome do nível');
testContent('scripts/level2_amazonia.js', /validatorMode: 'all'/, 'Modo validação (all)');
testContent('scripts/level2_amazonia.js', /apagarFocoAll/, 'Ação apagarFocoAll');
testContent('scripts/level2_amazonia.js', /for/, 'Conceito loop na dica');
testContent('scripts/level2_amazonia.js', /🔥|🌳/, 'Emojis temáticos');

log.title('8️⃣  Verificando Nível 3 — São Paulo');
testContent('scripts/level3_saopaulo.js', /id: "level3"/, 'ID do nível');
testContent('scripts/level3_saopaulo.js', /name: "São Paulo"/, 'Nome do nível');
testContent('scripts/level3_saopaulo.js', /validatorMode: 'all'/, 'Modo validação (all)');
testContent('scripts/level3_saopaulo.js', /aplicarPolitica/, 'Ação aplicarPolitica');
testContent('scripts/level3_saopaulo.js', /co2|CO₂/, 'Conceito CO₂');
testContent('scripts/level3_saopaulo.js', /🏙️|🚗|⚡/, 'Emojis da metrópole');

log.title('9️⃣  Verificando Package.json');
testContent('package.json', /"name"/, 'Nome do projeto');
testContent('package.json', /"scripts"/, 'Scripts npm');
testContent('package.json', /"start"/, 'Script start');
testContent('package.json', /live-server/, 'Servidor live-server');

log.title('🔟 Verificando Documentação');
testContent('README.md', /BioCode/, 'README principal');
testContent('README.md', /🎮|🌍|📖/, 'README com emojis');
testContent('MUDANCAS_V2.md', /Changelog/, 'Changelog v2.0');
testContent('MUDANCAS_V2.md', /feedback visual/, 'Feedback visual documentado');

log.title('📊 Resumo dos Testes');
const total = passedTests + failedTests;
const percentage = Math.round((passedTests / total) * 100);

console.log(`${colors.bold}Testes Passados:${colors.reset} ${colors.green}${passedTests}${colors.reset}/${total}`);
console.log(`${colors.bold}Testes Falhados:${colors.reset} ${colors.red}${failedTests}${colors.reset}/${total}`);
console.log(`${colors.bold}Taxa de Sucesso:${colors.reset} ${percentage}%`);

if (percentage === 100) {
  log.success(`\n✨ TODOS OS TESTES PASSARAM! BioCode v2.0 está pronto! 🎉\n`);
  process.exit(0);
} else if (percentage >= 90) {
  log.warn(`\n⚠️  A maioria dos testes passou (${percentage}%). Verifique os erros acima.\n`);
  process.exit(1);
} else {
  log.error(`\n❌ Muitos testes falharam (${percentage}%). Por favor, corrija os erros.\n`);
  process.exit(1);
}
