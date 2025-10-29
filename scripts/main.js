const gameState = {
  canvas: null,
  ctx: null,
  hud: {
    name: document.getElementById("level-name"),
    goal: document.getElementById("level-goal"),
    code: document.getElementById("code-hint")
  },
  dialogBox: document.getElementById("dialog-text"),
  player: {
    x: 320,
    y: 240,
    size: 24,
    speed: 2.5
  },
  movement: {
    up: false,
    down: false,
    left: false,
    right: false
  },
  levels: {},
  currentLevel: null,
  tutorialIndex: 0,
  lastFrame: 0,
  currentMissionStepIndex: 0 // Adicionado para controle da missão
};

// métricas do mundo e jogador (sistema rpg simples)
gameState.metrics = {
  riverCleanliness: 0, // 0 sujo, 1 limpo
  forestHealth: 0.5, // 0..1
  co2Level: 100 // ppm ou escala relativa
};
gameState.player.xp = 0;
gameState.levelStartTime = 0; // tempo de início do nível
gameState.levelScore = 0; // pontuação do nível

// Sistema de entidades interativas com hitboxes
gameState.entities = []; // Array de entidades do mapa
gameState.interactedEntities = new Set(); // Rastrear quais entidades já foram interagidas
gameState.waterClearance = 0; // Rastrear a limpeza da água (0 a 1)

// Sistema de interação
gameState.interaction = {
  range: 40, // distância para interagir
  nearestEntity: null,
  isNearEntity: false
};

// Ações públicas que o código do jogador pode chamar
window.limparRio = function() {
  gameState.metrics.riverCleanliness = 1;
  gameState.player.xp += 10;
  gameState.levelScore += 50;
  updateMetricsHud();
  // Efeito visual: rio clareando (partículas de cura nos pontos especiais)
  const positions = gameState.currentLevel?.specialPositions || [];
  for (const pos of positions) {
    addEffect('heal', pos.x + 32, pos.y + 32, 1000);
  }
  console.log('✓ Rio limpo! Água restaurada.');
};

window.apagarFoco = function(area) {
  // cada chamada aumenta a saúde da floresta
  gameState.metrics.forestHealth = Math.min(1, gameState.metrics.forestHealth + 0.05);
  gameState.player.xp += 5;
  gameState.levelScore += 25;
  updateMetricsHud();
  // Efeito visual: fogo sendo apagado
  if (area && area.x !== undefined && area.y !== undefined) {
    addEffect('success', area.x + 32, area.y + 32, 800);
  }
};

window.apagarFocoAll = function() {
  const positions = gameState.currentLevel?.specialPositions || [];
  for (const p of positions) {
    window.apagarFoco(p);
  }
  gameState.levelScore += 100; // bônus por apagar todos
  console.log('✓ Todos os focos apagados! Floresta salvaguardada.');
};

window.aplicarPolitica = function(name) {
  if (name === 'energia_limpa') {
    gameState.metrics.co2Level = Math.max(0, gameState.metrics.co2Level - 30);
    gameState.player.xp += 20;
    gameState.levelScore += 75;
  }
  updateMetricsHud();
  // Efeito visual: poluição reduzindo
  const positions = gameState.currentLevel?.specialPositions || [];
  for (const pos of positions) {
    addEffect('success', pos.x + 32, pos.y + 32, 1000);
  }
  console.log('✓ Política de energia limpa aplicada! CO₂ reduzido.');
};

function updateMetricsHud() {
  const xp = document.getElementById('player-xp');
  const river = document.getElementById('river-state');
  const forest = document.getElementById('forest-health');
  const co2 = document.getElementById('co2-level');
  const score = document.getElementById('level-score');
  
  if (xp) xp.textContent = String(gameState.player.xp);
  if (score) score.textContent = String(gameState.levelScore);
  if (river) {
    river.textContent = gameState.metrics.riverCleanliness >= 1 ? 'limpo' : 'sujo';
    river.classList.toggle('clean', gameState.metrics.riverCleanliness >= 1);
  }
  if (forest) {
    forest.textContent = Math.round(gameState.metrics.forestHealth*100) + '%';
    forest.classList.toggle('healthy', gameState.metrics.forestHealth >= 0.8);
  }
  if (co2) {
    co2.textContent = String(gameState.metrics.co2Level);
    co2.classList.toggle('danger', gameState.metrics.co2Level > 80);
    co2.classList.toggle('safe', gameState.metrics.co2Level <= 50);
  }
}

// Sistema de efeitos visuais (partículas de sucesso, brilhos, etc)
gameState.effects = [];
function addEffect(type, x, y, duration = 1000) {
  gameState.effects.push({
    type,
    x,
    y,
    startTime: Date.now(),
    duration,
    age: 0
  });
}

function updateEffects(delta) {
  const now = Date.now();
  for (let i = gameState.effects.length - 1; i >= 0; i--) {
    const eff = gameState.effects[i];
    eff.age = now - eff.startTime;
    if (eff.age > eff.duration) {
      gameState.effects.splice(i, 1);
    }
  }
}

function drawEffects(ctx) {
  for (const eff of gameState.effects) {
    const progress = Math.min(1, eff.age / eff.duration);
    const alpha = 1 - progress;
    if (eff.type === 'success') {
      ctx.fillStyle = `rgba(34, 255, 34, ${alpha * 0.8})`;
      ctx.font = `bold ${32 + progress * 16}px Arial`;
      ctx.textAlign = 'center';
      ctx.fillText('✓', eff.x, eff.y - progress * 40);
    } else if (eff.type === 'heal') {
      ctx.fillStyle = `rgba(100, 200, 100, ${alpha})`;
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const r = 20 + progress * 30;
        ctx.fillRect(
          eff.x + Math.cos(angle) * r - 2,
          eff.y + Math.sin(angle) * r - 2,
          4,
          4
        );
      }
    } else if (eff.type === 'fire') {
      ctx.fillStyle = `rgba(255, 100, 0, ${alpha * 0.6})`;
      ctx.beginPath();
      ctx.arc(eff.x, eff.y - progress * 20, 15 - progress * 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (eff.type === 'extinguish') {
      // Efeito visual de fogo sendo apagado com gotículas de água
      const size = 20 + progress * 15;
      ctx.fillStyle = `rgba(100, 150, 255, ${alpha * 0.9})`;
      ctx.beginPath();
      ctx.arc(eff.x, eff.y, size, 0, Math.PI * 2);
      ctx.fill();
      
      // Gotículas caindo
      for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2;
        const dropX = eff.x + Math.cos(angle) * size * 1.2;
        const dropY = eff.y + Math.sin(angle) * size * 1.2 + progress * 20;
        ctx.fillStyle = `rgba(100, 200, 255, ${alpha * 0.6})`;
        ctx.beginPath();
        ctx.arc(dropX, dropY, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (eff.type === 'cleanup') {
      // Efeito visual de limpeza de poluição (óleo/lixo)
      const size = 15 + progress * 20;
      // Cores em degradê verde -> azul (limpeza/água pura)
      const hue = 120 - progress * 120; // Verde para azul
      ctx.fillStyle = `rgba(76, 175, 80, ${alpha * 0.8})`; // Verde
      ctx.beginPath();
      ctx.arc(eff.x, eff.y, size, 0, Math.PI * 2);
      ctx.fill();
      
      // Partículas de limpeza em volta
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + progress * 0.5;
        const distance = size * 1.3 - progress * 5;
        const particleX = eff.x + Math.cos(angle) * distance;
        const particleY = eff.y + Math.sin(angle) * distance;
        ctx.fillStyle = `rgba(76, 175, 80, ${alpha * 0.5})`;
        ctx.beginPath();
        ctx.arc(particleX, particleY, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (eff.type === 'warning') {
      // Aviso visual
      ctx.fillStyle = `rgba(255, 165, 0, ${alpha * 0.8})`;
      ctx.font = `bold 16px Arial`;
      ctx.textAlign = 'center';
      ctx.fillText('⚠️ Já interagido', eff.x, eff.y);
    }
  }
}

function initGame() {
  const canvas = document.getElementById("game-canvas");
  if (!canvas) {
    console.error("Canvas missing");
    return;
  }

  gameState.canvas = canvas;
  gameState.ctx = canvas.getContext("2d");
  
  // Configurar botão de início
  const btnStart = document.getElementById('btn-start-game');
  if (btnStart) {
    btnStart.addEventListener('click', hideSplashScreen);
  }
  
  // tornar init async para carregar assets
  (async () => {
    loadLevelConfigs();
    await loadAssets();
    bindInput();
    switchLevel("level1");
    window.requestAnimationFrame(loop);
  })();
}

function hideSplashScreen() {
  const splash = document.getElementById('splash-screen');
  const main = document.getElementById('main-game');
  if (splash) {
    splash.classList.add('hidden');
  }
  if (main) {
    main.classList.remove('hidden');
  }
}

function loadLevelConfigs() {
  if (!Array.isArray(window.levelConfigs)) {
    console.warn("No levels registered");
    return;
  }

  for (const level of window.levelConfigs) {
    gameState.levels[level.id] = level;
  }
}

function bindInput() {
  window.addEventListener("keydown", (event) => {
    const panel = document.getElementById('code-panel');
    if (panel && !panel.classList.contains('hidden')) {
      // Painel aberto: não processar controles de jogo
      return;
    }
    // Avançar tutorial com Espaço
    if (event.key === ' ') {
      event.preventDefault();
      advanceTutorial();
      return;
    }
    // Abrir painel de código com U
    if (event.key.toLowerCase() === 'u') {
      event.preventDefault();
      toggleCodePanel();
      return;
    }
    // Trocar nível com Enter
    if (event.key === 'Enter') {
      cycleLevel();
      return;
    }
    // Movimentação
    setMovement(event.key, true);
  });

  window.addEventListener("keyup", (event) => {
    const panel = document.getElementById('code-panel');
    if (panel && !panel.classList.contains('hidden')) {
      // painel aberto: não processar controles de jogo
      return;
    }
    setMovement(event.key, false);
  });
}

function setMovement(key, value) {
  switch (key) {
    case "ArrowUp":
    case "w":
    case "W":
      gameState.movement.up = value;
      break;
    case "ArrowDown":
    case "s":
    case "S":
      gameState.movement.down = value;
      break;
    case "ArrowLeft":
    case "a":
    case "A":
      gameState.movement.left = value;
      break;
    case "ArrowRight":
    case "d":
    case "D":
      gameState.movement.right = value;
      break;
    default:
      break;
  }
}

function cycleLevel() {
  const ids = Object.keys(gameState.levels);
  if (ids.length === 0) {
    return;
  }
  const currentIndex = ids.indexOf(gameState.currentLevel?.id || "level1");
  const nextIndex = (currentIndex + 1) % ids.length;
  switchLevel(ids[nextIndex]);
}

function switchLevel(levelId) {
  const level = gameState.levels[levelId];
  if (!level) {
    console.warn("Unknown level", levelId);
    return;
  }

  gameState.currentLevel = level;
  gameState.tutorialIndex = 0;
  gameState.currentMissionStepIndex = 0; // iniciar etapa de missão
  gameState.player.x = gameState.canvas.width / 2;
  gameState.player.y = gameState.canvas.height / 2;
  gameState.levelStartTime = Date.now(); // registrar início do nível
  gameState.levelScore = 0; // resetar score
  gameState.entities = []; // resetar entidades
  gameState.interactedEntities.clear(); // resetar interações
  gameState.waterClearance = 0; // resetar limpeza da água
  // resetar poluição do rio persistente para o nível
  gameState.riverPollution = [];
  
  // Carregar entidades do nível
  if (level.entities && Array.isArray(level.entities)) {
    gameState.entities = level.entities.map(e => createEntity(e.x, e.y, e.width, e.height, e.type, e.config));
  }
  // Gerar poluição ambiente no rio para níveis com água
  generateRiverPollutionPositions();
  
  updateHud();
  updateDialog(level.tutorial?.[0] || "Nova missão em andamento.");
  updateMetricsHud();
}

function updateHud() {
  const level = gameState.currentLevel;
  if (!level) {
    return;
  }
  gameState.hud.name.textContent = `${level.name} — ${level.theme}`;
  gameState.hud.goal.textContent = level.goal;
  
  // Exibir dicas ao invés do código puro
  const codeHintEl = gameState.hud.code;
  if (codeHintEl && level.codeTips && Array.isArray(level.codeTips)) {
    // Selecionar uma dica aleatória ou rotacionar
    const tipIndex = Math.floor(Math.random() * level.codeTips.length);
    codeHintEl.textContent = level.codeTips[tipIndex];
    codeHintEl.style.fontStyle = 'italic';
  } else {
    codeHintEl.textContent = level.codeHint;
    codeHintEl.style.fontStyle = 'normal';
  }
}

function updateDialog(message) {
  gameState.dialogBox.textContent = message;
}

function advanceTutorial() {
  const level = gameState.currentLevel;
  if (!level || !Array.isArray(level.tutorial)) {
    return;
  }
  gameState.tutorialIndex = Math.min(
    gameState.tutorialIndex + 1,
    level.tutorial.length - 1
  );
  updateDialog(level.tutorial[gameState.tutorialIndex]);
}

function loop(timestamp) {
  const delta = timestamp - gameState.lastFrame;
  gameState.lastFrame = timestamp;

  updatePlayer(delta);
  updateParticles(delta);
  updateEffects(delta);
  updateLevelTimer(); // atualizar tempo decorrido do nível
  updateNearestEntity(); // atualizar entidade mais próxima para interação
  updateMetricsHud(); // atualizar HUD com métricas em tempo real
  render();

  window.requestAnimationFrame(loop);
}

function updateLevelTimer() {
  if (!gameState.levelStartTime) return;
  const elapsed = Math.floor((Date.now() - gameState.levelStartTime) / 1000);
  const timeEl = document.getElementById('level-time');
  if (timeEl) {
    timeEl.textContent = elapsed + 's';
  }
}

function updatePlayer(delta) {
  const { movement, player } = gameState;
  const distance = player.speed * (delta / 16.67);

  if (movement.up) {
    player.y -= distance;
  }
  if (movement.down) {
    player.y += distance;
  }
  if (movement.left) {
    player.x -= distance;
  }
  if (movement.right) {
    player.x += distance;
  }

  clampPlayerToCanvas();
}

function clampPlayerToCanvas() {
  const { canvas, player } = gameState;
  const half = player.size / 2;
  player.x = Math.max(half, Math.min(canvas.width - half, player.x));
  player.y = Math.max(half, Math.min(canvas.height - half, player.y));
}

function render() {
  const { ctx, canvas, currentLevel, player } = gameState;
  if (!ctx || !canvas) {
    return;
  }
  const palette = currentLevel?.mapPalette || {
    ground: "#0b2f2f",
    water: "#134e5e",
    special: "#f6f4f0"
  };

  // chão com textura
  drawGround(ctx, canvas);
  // assets
  const waterImg = gameState.assets?.water;

  // Elementos por nível (desenho ordenado): primeiro rios/águas de fundo quando aplicável,
  // depois elementos estáticos (árvores, casas, prédios), então zonas especiais, jogador e partículas.
  const ambient = gameState.currentLevel?.ambientType;
  // desenhar água de fundo padrão (saopaulo usa banda inferior)
  if (ambient === 'saopaulo') {
    if (waterImg) {
      const pattern = ctx.createPattern(waterImg, 'repeat');
      ctx.fillStyle = pattern;
      ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height * 0.4);
    } else {
      drawWaterBand(ctx, canvas, palette.water);
    }
  }
  if (ambient === 'saopaulo') {
    // desenhar predios ao fundo
    const bImg = gameState.assets?.building;
    for (let i = 0; i < 6; i++) {
      const bx = i * 110 + 20;
      const by = 20 + (i % 2) * 10;
      if (bImg) ctx.drawImage(bImg, bx, by, 64, 96);
    }
    // desenhar faixa de asfalto no meio inferior (onde os carros rodam)
    const asphalt = gameState.assets?.asphalt;
    const roadY = Math.floor(canvas.height * 0.72);
    const roadH = 64;
    if (asphalt) {
      ctx.fillStyle = ctx.createPattern(asphalt, 'repeat');
      ctx.fillRect(0, roadY, canvas.width, roadH);
    } else {
      ctx.fillStyle = '#2b2b2b';
      ctx.fillRect(0, roadY, canvas.width, roadH);
    }
    // carros na rua (movendo) — usar imagens coloridas alternadas e posicionar dentro da estrada
    gameState._cars = gameState._cars || [];
    if (gameState._cars.length === 0) {
      for (let i = 0; i < 6; i++) {
        gameState._cars.push({x: Math.random()*canvas.width, y: roadY + 8 + (i%3)*18, vx: 40+Math.random()*100, color: i%2===0? 'car_blue':'car_green'});
      }
    }
    const carBlue = gameState.assets?.car_blue;
    const carGreen = gameState.assets?.car_green;
    for (let c of gameState._cars) {
      c.x += c.vx * 0.016;
      if (c.x > canvas.width + 80) c.x = -100;
      const img = c.color === 'car_blue' ? carBlue : carGreen;
      if (img) ctx.drawImage(img, c.x, c.y, 48, 24);
    }
  } else if (ambient === 'belém') {
    // Belém (top-down): casas (telhados) posicionadas acima da metade do mapa
    // e água na faixa inferior do cenário (por exemplo, últimos 25%) para evitar sobreposição.
    const roof = gameState.assets?.roof;
    // desenhar casas com distribuição mais "orgânica" e evitando o rio
    if (roof) {
      const waterTopLocal = Math.floor(canvas.height * 0.75);
      const maxY = Math.max(20, waterTopLocal - 80); // margem para não invadir o rio
      const minY = Math.floor(canvas.height * 0.08);
      const minX = 8;
      const maxX = canvas.width - 72; // 64 de largura + margem
      const count = Math.max(5, Math.min(10, Math.floor(canvas.width / 120))); // 5 a 10 casas
      const minDist = 72; // distância mínima entre casas

      // gerar uma única vez por nível/tamanho de canvas
      const needGen = !Array.isArray(gameState._belemHouses)
        || gameState._belemHouses.length === 0
        || gameState._belemHousesCanvasW !== canvas.width
        || gameState._belemHousesCanvasH !== canvas.height;
      if (needGen) {
        gameState._belemHouses = [];
        let attempts = 0;
        while (gameState._belemHouses.length < count && attempts < count * 20) {
          attempts++;
          const x = Math.floor(minX + Math.random() * (maxX - minX));
          const y = Math.floor(minY + Math.random() * (maxY - minY));
          // checar distância mínima
          let ok = true;
          for (const h of gameState._belemHouses) {
            const dx = h.x - x;
            const dy = h.y - y;
            if (Math.hypot(dx, dy) < minDist) { ok = false; break; }
          }
          if (ok) gameState._belemHouses.push({ x, y });
        }
        gameState._belemHousesCanvasW = canvas.width;
        gameState._belemHousesCanvasH = canvas.height;
      }

      for (const h of gameState._belemHouses) {
        ctx.drawImage(roof, h.x, h.y, 64, 48);
      }
    }
    // desenhar água na faixa inferior do mapa (por baixo de tudo)
    const waterTop = Math.floor(canvas.height * 0.75);
    
    // Calcular cor da água baseada na limpeza
    let waterColor = palette.water;
    if (gameState.waterClearance > 0) {
      // Interpolar entre água suja (#1b8a6b) e água limpa (#00d4ff)
      const dirtyColor = { r: 27, g: 138, b: 107 };
      const cleanColor = { r: 0, g: 212, b: 255 };
      const t = gameState.waterClearance;
      const r = Math.round(dirtyColor.r + (cleanColor.r - dirtyColor.r) * t);
      const g = Math.round(dirtyColor.g + (cleanColor.g - dirtyColor.g) * t);
      const b = Math.round(dirtyColor.b + (cleanColor.b - dirtyColor.b) * t);
      waterColor = `rgb(${r}, ${g}, ${b})`;
    }
    
    if (waterImg) {
      ctx.fillStyle = ctx.createPattern(waterImg, 'repeat');
      ctx.fillRect(0, waterTop, canvas.width, canvas.height - waterTop);
    } else {
      ctx.fillStyle = waterColor;
      ctx.fillRect(0, waterTop, canvas.width, canvas.height - waterTop);
    }
    
    // Adicionar camada de brilho quando a água está limpa
    if (gameState.waterClearance > 0.5) {
      const glowIntensity = (gameState.waterClearance - 0.5) * 2; // 0 a 1
      ctx.fillStyle = `rgba(0, 212, 255, ${glowIntensity * 0.3})`;
      ctx.fillRect(0, waterTop, canvas.width, canvas.height - waterTop);
    }
    
    // poluição visível sobre a água
    drawWaterPollution(ctx);
  } else if (ambient === 'amazonia') {
    // amazonas: floresta densa
    const treeImgLocal = gameState.assets?.tree;
    if (treeImgLocal) {
      for (let i = 0; i < 40; i++) {
        const tx = (i * 73) % canvas.width;
        const ty = 50 + (i%7)*22;
        ctx.drawImage(treeImgLocal, tx, ty, 48, 64);
      }
    }
    // rio natural (fundo) — desenhar antes das árvores
    if (waterImg) {
      ctx.fillStyle = ctx.createPattern(waterImg, 'repeat');
      ctx.beginPath();
      ctx.moveTo(0, canvas.height*0.65);
      ctx.bezierCurveTo(canvas.width*0.2, canvas.height*0.6, canvas.width*0.4, canvas.height*0.75, canvas.width*0.6, canvas.height*0.7);
      ctx.bezierCurveTo(canvas.width*0.7, canvas.height*0.66, canvas.width*0.85, canvas.height*0.74, canvas.width, canvas.height*0.7);
      ctx.lineTo(canvas.width, canvas.height);
      ctx.lineTo(0, canvas.height);
      ctx.closePath();
      ctx.fill();
    }
    // poluição visível sobre o rio
    drawWaterPollution(ctx);
    // agora desenhar as árvores por cima do rio
    const treeImg = gameState.assets?.tree;
    if (treeImg) {
      for (let i = 0; i < 40; i++) {
        const tx = (i * 73) % canvas.width;
        const ty = 50 + (i%7)*22;
        ctx.drawImage(treeImg, tx, ty, 48, 64);
      }
    }
  }

  // desenhar jogador com sprite se disponível
  const pImg = gameState.assets?.player;
  drawShadow(ctx, player);
  if (pImg) {
    ctx.drawImage(
      pImg,
      player.x - player.size / 2,
      player.y - player.size / 2,
      player.size,
      player.size
    );
  } else {
    ctx.fillStyle = "#ffee93";
    ctx.fillRect(
      player.x - player.size / 2,
      player.y - player.size / 2,
      player.size,
      player.size
    );
  }
  // desenhar particulas por cima
  drawParticles(ctx);
  // desenhar efeitos visuais (sucesso, cura, etc)
  drawEffects(ctx);
  // desenhar entidades interativas com seus tipos
  drawEntities();
  // desenhar hitboxes e indicadores
  drawEntityHitboxes();
  drawInteractionIndicator();
}

function drawWaterBand(ctx, canvas, color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height * 0.4);
}

function drawSpecialZones(ctx, canvas, color) {
  // desenhar zonas especiais nas posicoes definidas pelo nivel
  const img = gameState.assets?.special;
  const positions = gameState.currentLevel?.specialPositions || [];
  for (let pos of positions) {
    if (img) {
      ctx.drawImage(img, pos.x, pos.y, 64, 64);
    } else {
      ctx.fillStyle = color;
      ctx.fillRect(pos.x, pos.y, 60, 60);
    }
  }
}

// Gera posições de poluição no rio para o nível atual (apenas Belém)
function generateRiverPollutionPositions() {
  const ambient = gameState.currentLevel?.ambientType;
  const canvas = gameState.canvas;
  const items = [];
  if (!canvas) return;

  // Apenas em Belém há poluição visual no rio
  const count = ambient === 'belém' ? 10 : 0;
  if (count === 0) { gameState.riverPollution = []; return; }

  for (let i = 0; i < count; i++) {
    let x, y;
    if (ambient === 'belém') {
      const waterTop = Math.floor(canvas.height * 0.75);
      x = Math.random() * canvas.width;
      y = waterTop + Math.random() * (canvas.height - waterTop - 8);
    }
    const type = Math.random() < 0.55 ? 'debris' : 'oil_spill';
    const scale = type === 'oil_spill' ? (0.5 + Math.random() * 0.7) : (0.4 + Math.random() * 0.6);
    items.push({ x, y, type, scale });
  }
  gameState.riverPollution = items;
}

// Desenha poluição ambiente (entulho e manchas de óleo) sobre a água
function drawWaterPollution(ctx) {
  const items = gameState.riverPollution || [];
  if (!items.length) return;
  for (const it of items) {
    const img = gameState.assets?.[it.type];
    if (!img) continue;
    const baseSize = it.type === 'oil_spill' ? 64 : 40;
    const w = baseSize * it.scale;
    const h = (baseSize * (it.type === 'oil_spill' ? 0.6 : 0.6)) * it.scale;
    ctx.save();
    ctx.globalAlpha = it.type === 'oil_spill' ? 0.9 : 1.0;
    ctx.drawImage(img, it.x - w/2, it.y - h/2, w, h);
    ctx.restore();
  }
}

// Particulas simples para ambientacao
function updateParticles(delta) {
  gameState.particles = gameState.particles || [];
  const level = gameState.currentLevel;
  if (!level) return;
  const ambient = level.ambientType;
  // criar novas particulas conforme o ambient
  if (ambient === 'belém') {
    // chuva leve (Belém fica mais claro) — taxa reduzida
    if (Math.random() < 0.08) {
      gameState.particles.push({x: Math.random()*gameState.canvas.width, y: -10, vx: 0, vy: 120 + Math.random()*80, life: 1.5, type: 'rain'});
    }
  } else if (ambient === 'amazonia') {
    if (Math.random() < 0.15) {
      gameState.particles.push({x: Math.random()*gameState.canvas.width, y: -10, vx: (Math.random()-0.5)*20, vy: 40 + Math.random()*40, life: 2, type: 'leaf'});
    }
  } else if (ambient === 'saopaulo') {
    if (Math.random() < 0.03) {
      gameState.particles.push({x: Math.random()*gameState.canvas.width, y: Math.random()*gameState.canvas.height, vx: (Math.random()-0.5)*10, vy: (Math.random()-0.5)*10, life: 3, type: 'smog'});
    }
  }

  // atualizar particulas
  const now = Date.now();
  for (let i = gameState.particles.length - 1; i >= 0; i--) {
    const p = gameState.particles[i];
    p.x += (p.vx * delta) / 1000;
    p.y += (p.vy * delta) / 1000;
    p.life -= delta/1000;
    if (p.life <= 0 || p.y > gameState.canvas.height + 50 || p.x < -50 || p.x > gameState.canvas.width + 50) {
      gameState.particles.splice(i,1);
    }
  }
}

function drawParticles(ctx) {
  const pList = gameState.particles || [];
  for (let p of pList) {
    if (p.type === 'rain') {
      ctx.strokeStyle = 'rgba(200,220,255,0.6)';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x, p.y + 8);
      ctx.stroke();
    } else if (p.type === 'leaf') {
      ctx.fillStyle = 'rgba(34,139,34,0.8)';
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, 4, 2, Math.random()*Math.PI, 0, Math.PI*2);
      ctx.fill();
    } else if (p.type === 'smog') {
      ctx.fillStyle = 'rgba(80,80,80,0.12)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 18, 0, Math.PI*2);
      ctx.fill();
    }
  }
}

function drawShadow(ctx, player) {
  // Sombra principal
  ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
  ctx.beginPath();
  ctx.ellipse(
    player.x,
    player.y + player.size / 2 + 2,
    player.size / 2.2,
    player.size / 5,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();
  
  // Aura ao redor do jogador
  ctx.shadowColor = 'rgba(255, 200, 100, 0.3)';
  ctx.shadowBlur = 15;
  ctx.fillStyle = 'rgba(255, 200, 100, 0.1)';
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.size / 2 + 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
}

// Carrega assets (SVGs) e armazena em gameState.assets
function loadAssets() {
  gameState.assets = gameState.assets || {};
  const base = 'assets/images/';
  const list = {
    ground: base + 'ground.svg',
    water: base + 'water.svg',
    special: base + 'special.svg',
    player: base + 'player.svg',
    building: base + 'building.svg',
    car: base + 'car.svg',
    tree: base + 'tree.svg',
    roof: base + 'roof.svg',
    car_blue: base + 'car_blue.svg',
    car_green: base + 'car_green.svg',
    asphalt: base + 'asphalt.svg',
    // Entidades
    pescador: base + 'pescador.svg',
    manga_tree: base + 'manga_tree.svg',
    acai_tree: base + 'acai_tree.svg',
  park_tree: base + 'park_tree.svg',
    flames: base + 'flames.svg',
    flames_2: base + 'flames_2.svg',
  smoke: base + 'smoke.svg',
  smoke_2: base + 'smoke_2.svg',
    harpia: base + 'harpia.svg',
    jaguar: base + 'jaguar.svg',
    engenheiro: base + 'engenheiro.svg',
    operario: base + 'operario.svg',
    gerente: base + 'gerente.svg',
    // Poluição ambiente
    debris: base + 'debris.svg',
    oil_spill: base + 'oil_spill.svg'
  };

  const loadImage = (src) => new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });

  const promises = Object.keys(list).map(async (key) => {
    try {
      const img = await loadImage(list[key]);
      gameState.assets[key] = img;
    } catch (e) {
      console.warn('Failed to load', list[key], e);
    }
  });

  return Promise.all(promises);
}

// desenha chao com pattern se asset disponivel
function drawGround(ctx, canvas) {
  const img = gameState.assets?.ground;
  
  // Fundo base
  if (img) {
    const pattern = ctx.createPattern(img, 'repeat');
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else {
    // Gradiente melhorado
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    const ambient = gameState.currentLevel?.ambientType;
    
    if (ambient === 'saopaulo') {
      gradient.addColorStop(0, '#1a5f5f');
      gradient.addColorStop(0.5, '#0b3f3f');
      gradient.addColorStop(1, '#052b2b');
    } else if (ambient === 'amazonia') {
      gradient.addColorStop(0, '#2d5016');
      gradient.addColorStop(0.5, '#1e3a0f');
      gradient.addColorStop(1, '#0f2a05');
    } else if (ambient === 'belém') {
      gradient.addColorStop(0, '#3a4f5e');
      gradient.addColorStop(0.5, '#2a3f4e');
      gradient.addColorStop(1, '#1a2f3e');
    }
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  
  // Adicionar padrão sutil de grade
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.01)';
  ctx.lineWidth = 0.5;
  const gridSize = 40;
  
  for (let x = 0; x < canvas.width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  
  for (let y = 0; y < canvas.height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}


// Valida código inserido contra o hint da missão atual
function validateCode(inputCode) {
  const level = gameState.currentLevel;
  const stepIndex = gameState.currentMissionStepIndex;
  const feedbackEl = document.getElementById('code-feedback');

  if (!level || !feedbackEl) return;

  feedbackEl.className = 'code-feedback';

  // Se o nível define expectedPatterns, use validação por regex/padrões
  const patterns = level.expectedPatterns;
  const mode = level.validatorMode || 'all';
  if (Array.isArray(patterns) && patterns.length > 0) {
    const missing = [];
    for (const p of patterns) {
      try {
        const re = new RegExp(p, 'i');
        if (!re.test(inputCode)) missing.push(p);
      } catch (e) {
        if (!inputCode.toLowerCase().includes(String(p).toLowerCase())) missing.push(p);
      }
    }

    let passed = false;
    if (mode === 'all') passed = missing.length === 0;
    else if (mode === 'any') passed = missing.length < patterns.length;

    if (passed) {
      const step = level.missionSteps?.[stepIndex];
      feedbackEl.textContent = step?.successText || 'Correto!';
      feedbackEl.classList.add('correct');
      // executar ações do nível/etapa (usar stepIndex atual)
      runLevelActions(level, stepIndex);
      // só então avançar o índice da etapa
      gameState.currentMissionStepIndex = stepIndex + 1;
      setTimeout(() => { advanceTutorial(); toggleCodePanel(); }, 800);
    } else {
      if (mode === 'all') {
        const hints = {
          'if\\s*\\(': 'Estrutura IF obrigatória',
          'rio|river': 'Referência ao rio obrigatória',
          '===|==': 'Operador de comparação obrigatório',
          'sujo': 'Condiçãoúsica: verificar se rio está "sujo"',
          'limparRio': 'Chamar a função limparRio()',
          'for\\s*\\(': 'Loop FOR obrigatório',
          '\\bof\\b': 'Sintaxe de loop: FOR...OF',
          'floresta|area': 'Iterador na floresta/área',
          'apagarFoco\\(': 'Chamar apagarFoco() a cada iteração',
          'co2': 'Verificar a variável CO₂',
          '\\>\\s*\\d+|limite': 'Comparar CO₂ com um limite',
          'aplicarPolitica\\(': 'Aplicar política de energia limpa'
        };
        
        let msg = 'Faltam elementos: ';
        missing.forEach((m, i) => {
          msg += (hints[m] || m);
          if (i < missing.length - 1) msg += ' • ';
        });
        feedbackEl.textContent = msg;
      } else {
        feedbackEl.textContent = 'Tente incluir pelo menos um destes elementos: ' + patterns.join(', ');
      }
      feedbackEl.classList.add('wrong');
      if (window.CodePanelEnhanced) CodePanelEnhanced.recordAttempt(false);
    }
    return;
  }

  // Fallback: comportamento simples com base no hint
  const normalize = str => str.replace(/\s+/g, '').toLowerCase();
  const expected = normalize(level.codeHint || '');
  const actual = normalize(inputCode || '');
  if (expected && actual.includes(expected)) {
    const step = level.missionSteps?.[stepIndex];
    feedbackEl.textContent = step?.successText || 'Correto!';
    feedbackEl.classList.add('correct');
    // executar ações do nível/etapa (usar stepIndex atual)
    runLevelActions(level, stepIndex);
    gameState.currentMissionStepIndex = stepIndex + 1;
    setTimeout(() => { advanceTutorial(); toggleCodePanel(); }, 800);
  } else {
    feedbackEl.textContent = 'Código incorreto, tente novamente.';
    feedbackEl.classList.add('wrong');
    if (window.CodePanelEnhanced) CodePanelEnhanced.recordAttempt(false);
    feedbackEl.classList.add('wrong');
  }
}

// Executa actionOnSuccess definidas no level (array de {fn,args})
function runLevelActions(level, stepIndex) {
  if (!level) return;
  const allActions = [];
  if (Array.isArray(level.actionOnSuccess)) allActions.push(...level.actionOnSuccess);
  const step = typeof stepIndex === 'number' ? level.missionSteps?.[stepIndex] : null;
  if (step && Array.isArray(step.actionOnSuccess)) allActions.push(...step.actionOnSuccess);
  if (allActions.length === 0) return;

  for (const act of allActions) {
    try {
      if (typeof act === 'string') {
        const fn = window[act];
        if (typeof fn === 'function') fn();
      } else if (act && act.fn) {
        const fn = window[act.fn];
        const args = Array.isArray(act.args) ? act.args : [];
        if (typeof fn === 'function') fn(...args);
      }
      console.log('Executed level action', act);
    } catch (e) {
      console.warn('Error running level action', act, e);
    }
  }
  
  // Verificar se o nível foi completado (última etapa concluída)
  checkLevelCompletion();
}

function checkLevelCompletion() {
  const level = gameState.currentLevel;
  if (!level || !Array.isArray(level.missionSteps)) return;
  
  // Se chegou na última etapa ou passou
  if (gameState.currentMissionStepIndex >= level.missionSteps.length) {
    showLevelCompleteModal();
  }
}

// Função para criar uma entidade interativa
function createEntity(x, y, width, height, type, config = {}) {
  return {
    x,
    y,
    width,
    height,
    type, // 'tree', 'house', 'river', 'special', 'pollution', etc.
    isInteractable: config.isInteractable !== false,
    message: config.message || `Interagir com ${type}`,
    reward: config.reward || 0,
    canInteractMultiple: config.canInteractMultiple || false,
    onInteract: config.onInteract || null,
    visualEffect: config.visualEffect || null
  };
}

// Função para verificar colisão (hitbox) entre dois objetos
function checkCollision(obj1, obj2) {
  return obj1.x < obj2.x + obj2.width &&
         obj1.x + obj1.width > obj2.x &&
         obj1.y < obj2.y + obj2.height &&
         obj1.y + obj1.width > obj2.y;
}

// Função para calcular distância entre dois pontos
function getDistance(x1, y1, x2, y2) {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

// Função para encontrar entidade mais próxima do jogador
function updateNearestEntity() {
  const playerCenterX = gameState.player.x + gameState.player.size / 2;
  const playerCenterY = gameState.player.y + gameState.player.size / 2;
  let nearest = null;
  let minDist = gameState.interaction.range;
  
  for (const entity of gameState.entities) {
    if (!entity.isInteractable) continue;
    const entityCenterX = entity.x + entity.width / 2;
    const entityCenterY = entity.y + entity.height / 2;
    const dist = getDistance(playerCenterX, playerCenterY, entityCenterX, entityCenterY);
    
    if (dist < minDist) {
      minDist = dist;
      nearest = entity;
    }
  }
  
  gameState.interaction.nearestEntity = nearest;
  gameState.interaction.isNearEntity = nearest !== null;
}

// Função para interagir com entidade mais próxima
function interactWithEntity() {
  const entity = gameState.interaction.nearestEntity;
  if (!entity) return;
  
  const alreadyInteracted = gameState.interactedEntities.has(entity);
  if (alreadyInteracted && !entity.canInteractMultiple) {
    addEffect('warning', entity.x + entity.width / 2, entity.y - 20, 1500);
    return;
  }
  
  // Adicionar à lista de interagidas
  gameState.interactedEntities.add(entity);
  
  // Mostrar mensagem
  addEffect('success', entity.x + entity.width / 2, entity.y - 20, 1500);
  
  // Efeito especial para fogo sendo apagado
  if (entity.type === 'pollution_fire') {
    addEffect('extinguish', entity.x + entity.width / 2, entity.y + entity.height / 2, 800);
    
    // Remover o fogo do array de entidades
    const entityIndex = gameState.entities.indexOf(entity);
    if (entityIndex > -1) {
      gameState.entities.splice(entityIndex, 1);
    }
  }
  
  // Efeito para fumaça sendo dispersada
  if (entity.type === 'pollution_smoke') {
    addEffect('cleanup', entity.x + entity.width / 2, entity.y + entity.height / 2, 800);
    // Remover a fumaça do array de entidades
    const entityIndex = gameState.entities.indexOf(entity);
    if (entityIndex > -1) {
      gameState.entities.splice(entityIndex, 1);
    }
  }
  
  // Efeito especial para óleo/lixo sendo limpo
  if (entity.type === 'pollution_debris' || entity.type === 'pollution_oil_spill') {
    addEffect('cleanup', entity.x + entity.width / 2, entity.y + entity.height / 2, 800);
    
    // Remover TODOS os itens da MESMA CATEGORIA em gameState.entities
    gameState.entities = gameState.entities.filter(e => e.type !== entity.type);
    
    // Remover TODOS os itens visuais da MESMA CATEGORIA em gameState.riverPollution
    if (gameState.riverPollution && gameState.riverPollution.length > 0) {
      const visualType = entity.type === 'pollution_debris' ? 'debris' : 'oil_spill';
      gameState.riverPollution = gameState.riverPollution.filter(p => p.type !== visualType);
    }
    
    // Verificar se toda a poluição foi removida em Belém
    const hasPollution = gameState.riverPollution && gameState.riverPollution.length > 0;
    const hasPollutionEntities = gameState.entities.some(e => 
      e.type === 'pollution_debris' || e.type === 'pollution_oil_spill'
    );
    
    if (!hasPollution && !hasPollutionEntities) {
      gameState.waterClearance = 1; // Água totalmente limpa!
      addEffect('success', 320, 360, 2000); // Efeito visual na água
    }
  }
  
  // Executar callback customizado
  if (entity.onInteract && typeof entity.onInteract === 'function') {
    entity.onInteract();
  }
  
  // Executar efeito visual
  if (entity.visualEffect) {
    createInteractionEffect(entity.x + entity.width / 2, entity.y + entity.height / 2, entity.visualEffect);
  }
  
  // Dar recompensa
  if (entity.reward > 0) {
    gameState.player.xp += entity.reward;
    gameState.levelScore += entity.reward;
    updateMetricsHud();
  }
}

// Criar efeito visual de interação
function createInteractionEffect(x, y, type) {
  const particleCount = 12;
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2;
    const speed = 2 + Math.random() * 2;
    gameState.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 40,
      maxLife: 40,
      size: 4 + Math.random() * 4,
      color: type === 'heal' ? '#90EE90' : type === 'fire' ? '#FF6347' : '#FFD700'
    });
  }
}

// Renderizar hitboxes das entidades (debug mode - remover depois)
function drawEntityHitboxes() {
  const ctx = gameState.canvas.getContext('2d');
  
  for (let i = 0; i < gameState.entities.length; i++) {
    const entity = gameState.entities[i];
    
    if (entity === gameState.interaction.nearestEntity) {
      // Hitbox ativa (perto do jogador): amarelo/dourado
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.8)';
      ctx.lineWidth = 3;
      ctx.shadowColor = 'rgba(255, 215, 0, 0.6)';
      ctx.shadowBlur = 10;
    } else {
      // Hitbox normal: verde semi-transparente
      ctx.strokeStyle = 'rgba(0, 200, 100, 0.4)';
      ctx.lineWidth = 1;
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
    }
    
    // Desenhar border arredondado
    const x = entity.x;
    const y = entity.y;
    const w = entity.width;
    const h = entity.height;
    const radius = 4;
    
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.stroke();
  }
}

// Renderizar indicador de interação perto do jogador
// Renderizar entidades com seus tipos específicos
function drawEntities() {
  const ctx = gameState.canvas.getContext('2d');
  
  for (const entity of gameState.entities) {
    const x = entity.x;
    const y = entity.y;
    const w = entity.width;
    const h = entity.height;
    
    let img = null;
    const type = entity.type;

    // Mapeia o tipo da entidade para a chave do asset
    const assetMap = {
      'pescador': 'pescador',
      'tree_manga': 'manga_tree',
      'tree_acai': 'acai_tree',
      'animal_jaguar': 'jaguar',
      'animal_harpia': 'harpia',
      'pollution_fire': 'flames',
      'pollution_smoke': 'smoke',
      'pollution_debris': 'debris',
      'pollution_oil_spill': 'oil_spill',
      'engineer': 'engenheiro',
      'worker': 'operario',
      'manager': 'gerente',
      // Tipos genéricos (fallback)
      'tree': 'tree',
      'animal': 'jaguar', // Padrão para animal
      'pollution': 'flames', // Padrão para poluição
      'house': 'pescador',
      'river': null,
  'park': 'park_tree',
      'factory': 'engenheiro',
      'road': null,
      'renewable': null
    };

    let assetKey = assetMap[type];

    // Lógica para tipos mais complexos que podem não ter um asset direto
    if (!assetKey) {
        if (type.startsWith('animal')) assetKey = 'jaguar';
        else if (type.startsWith('tree')) assetKey = 'tree';
        else if (type.startsWith('pollution')) assetKey = 'flames';
    }

    // Animação para chamas e fumaça
    if (assetKey === 'flames') {
      const frame = Math.floor(Date.now() / 500) % 2 === 0 ? 'flames' : 'flames_2';
      img = gameState.assets[frame];
    } else if (assetKey === 'smoke') {
      const frame = Math.floor(Date.now() / 600) % 2 === 0 ? 'smoke' : 'smoke_2';
      img = gameState.assets[frame];
    } else if (assetKey) {
      img = gameState.assets[assetKey];
    }
    
    if (img) {
      ctx.drawImage(img, x, y, w, h);
    }
    // Se não houver imagem, apenas deixa o hitbox visível (não desenha nada)
  }
}

function drawInteractionIndicator() {
  if (!gameState.interaction.isNearEntity) return;
  
  const ctx = gameState.canvas.getContext('2d');
  const entity = gameState.interaction.nearestEntity;
  const x = entity.x + entity.width / 2;
  const y = entity.y - 45;
  
  // Efeito de pulsação
  const pulse = Math.sin(Date.now() / 200) * 0.3 + 0.7;
  
  // Fundo arredondado com gradiente
  ctx.fillStyle = `rgba(255, 215, 0, ${0.95 * pulse})`;
  ctx.strokeStyle = '#FFD700';
  ctx.lineWidth = 2;
  
  const w = 90;
  const h = 35;
  const radius = 8;
  
  // Desenhar caixa arredondada
  ctx.beginPath();
  ctx.moveTo(x - w/2 + radius, y - h/2);
  ctx.lineTo(x + w/2 - radius, y - h/2);
  ctx.quadraticCurveTo(x + w/2, y - h/2, x + w/2, y - h/2 + radius);
  ctx.lineTo(x + w/2, y + h/2 - radius);
  ctx.quadraticCurveTo(x + w/2, y + h/2, x + w/2 - radius, y + h/2);
  ctx.lineTo(x - w/2 + radius, y + h/2);
  ctx.quadraticCurveTo(x - w/2, y + h/2, x - w/2, y + h/2 - radius);
  ctx.lineTo(x - w/2, y - h/2 + radius);
  ctx.quadraticCurveTo(x - w/2, y - h/2, x - w/2 + radius, y - h/2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  
  // Texto com sombra
  ctx.fillStyle = '#000';
  ctx.font = 'bold 13px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
  ctx.shadowOffsetY = 1;
  ctx.shadowBlur = 3;
  ctx.fillText('Pressione E', x, y);
  ctx.shadowColor = 'transparent';
}

window.addEventListener("load", () => {
  initGame();
  const execBtn = document.getElementById('execute-code');
  const codeInput = document.getElementById('code-input');
  const btnNext = document.getElementById('btn-next-level');
  const btnRetry = document.getElementById('btn-retry-level');
  
  if (execBtn && codeInput) {
    execBtn.addEventListener('click', () => {
      try {
        eval(codeInput.value);
      } catch (e) {
        console.error('Erro no código:', e);
      }
      validateCode(codeInput.value);
    });
  }
  
  if (btnNext) {
    btnNext.addEventListener('click', () => {
      hideLevelCompleteModal();
      cycleLevel();
    });
  }
  
  if (btnRetry) {
    btnRetry.addEventListener('click', () => {
      hideLevelCompleteModal();
      switchLevel(gameState.currentLevel?.id);
    });
  }
  
  // Event listener para tecla E (interação)
  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'e') {
      interactWithEntity();
    }
  });
  
  // Event listener para clique do mouse (interação)
  gameState.canvas.addEventListener('click', (e) => {
    if (!gameState.interaction.isNearEntity) return;
    const rect = gameState.canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    
    // Se clicou perto da entidade mais próxima
    const entity = gameState.interaction.nearestEntity;
    const dist = getDistance(clickX, clickY, entity.x + entity.width / 2, entity.y + entity.height / 2);
    if (dist < 50) {
      interactWithEntity();
    }
  });
});

// Alterna visibilidade do painel de código
function toggleCodePanel() {
  const panel = document.getElementById('code-panel');
  const feedback = document.getElementById('code-feedback');
  const input = document.getElementById('code-input');
  if (panel) {
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden')) {
      input.value = '';
      if (feedback) { feedback.textContent = ''; feedback.className = 'code-feedback'; }
      input.focus();
      if (window.CodePanelEnhanced) window.CodePanelEnhanced.resetOnOpen();
    }
  }
}

function showLevelCompleteModal() {
  const modal = document.getElementById('level-complete-modal');
  const level = gameState.currentLevel;
  const elapsed = Math.floor((Date.now() - gameState.levelStartTime) / 1000);
  
  if (modal && level) {
    const titleEl = document.getElementById('complete-title');
    const msgEl = document.getElementById('complete-message');
    const statsEl = document.getElementById('complete-stats');
    

    let victoryMsg = '';
    let emoji = '✨';
    if (level.id === 'level1') {
      victoryMsg = 'O Rio Amazônico brilha novamente! 💧✨';
      emoji = '💧';
    } else if (level.id === 'level2') {
      victoryMsg = 'A Floresta respira livremente! 🌳✨';
      emoji = '🌳';
    } else if (level.id === 'level3') {
      victoryMsg = 'São Paulo se torna uma metrópole verde! 🏙️✨';
      emoji = '🏙️';
    }
    
    titleEl.textContent = `${emoji} ${level.name} — MISSÃO CONCLUÍDA!`;
    msgEl.innerHTML = `
      <div style="text-align: center; font-size: 1.2em; margin-bottom: 15px;">
        ${victoryMsg}
      </div>
      <div style="text-align: center; font-size: 0.95em; color: #666;">
        ${level.storyText || 'Você fez uma diferença real neste bioma!'}
      </div>
      <div style="margin-top: 15px; padding: 10px; background: rgba(0,255,0,0.1); border-radius: 5px; text-align: center;">
        <strong>Métricas Finais:</strong><br>
        🌊 Rio: ${Math.round(gameState.metrics.riverCleanliness * 100)}% | 
        🌳 Floresta: ${Math.round(gameState.metrics.forestHealth * 100)}% | 
        CO₂: ${Math.round(gameState.metrics.co2Level)} ppm
      </div>
    `;
    
    statsEl.innerHTML = `
      ⭐ <strong>XP Total:</strong> ${gameState.player.xp} | 
      📊 <strong>Score:</strong> ${gameState.levelScore} | 
      ⏱️ <strong>Tempo:</strong> ${elapsed}s | 
      🎯 <strong>Dificuldade:</strong> ${level.difficulty}/3
    `;
    
    modal.classList.remove('hidden');
  }
}

function hideLevelCompleteModal() {
  const modal = document.getElementById('level-complete-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}
