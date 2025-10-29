/**
 * GameState.js - Gerenciamento centralizado do estado do jogo
 * Encapsula: player, level, metrics, entities, effects
 */

class GameState {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    
    // UI References
    this.hud = {
      name: document.getElementById("level-name"),
      goal: document.getElementById("level-goal"),
      code: document.getElementById("code-hint")
    };
    this.dialogBox = document.getElementById("dialog-text");
    
    // Player state
    this.player = {
      x: 320,
      y: 240,
      size: 24,
      speed: 2.5,
      xp: 0
    };
    
    // Movement flags
    this.movement = {
      up: false,
      down: false,
      left: false,
      right: false
    };
    
    // World metrics
    this.metrics = {
      riverCleanliness: 0,
      forestHealth: 0.5,
      co2Level: 100
    };
    
    // Level management
    this.levels = {};
    this.currentLevel = null;
    this.currentLevelId = null;
    this.tutorialIndex = 0;
    this.currentMissionStepIndex = 0;
    
    // Timing
    this.levelStartTime = 0;
    this.levelScore = 0;
    this.lastFrame = 0;
    
    // Entities and interaction
    this.entities = [];
    this.interactedEntities = new Set();
    this.waterClearance = 0;
    
    this.interaction = {
      range: 40,
      nearestEntity: null,
      isNearEntity: false
    };
    
    // Effects system
    this.effects = [];
    this.particles = [];
  }
  
  /**
   * Inicializa o canvas e contexto
   */
  initCanvas(canvasElement) {
    this.canvas = canvasElement;
    this.ctx = this.canvas.getContext('2d');
  }
  
  /**
   * Registra um nível
   */
  registerLevel(levelId, levelConfig) {
    this.levels[levelId] = levelConfig;
  }
  
  /**
   * Carrega um nível
   */
  loadLevel(levelId) {
    if (!this.levels[levelId]) {
      console.error(`Nível ${levelId} não registrado`);
      return false;
    }
    
    this.currentLevel = this.levels[levelId];
    this.currentLevelId = levelId;
    this.tutorialIndex = 0;
    this.currentMissionStepIndex = 0;
    this.levelStartTime = performance.now();
    this.levelScore = 0;
    this.entities = [...this.currentLevel.entities];
    this.interactedEntities.clear();
    this.effects = [];
    this.particles = [];
    
    // Reset player position
    this.player.x = 320;
    this.player.y = 240;
    
    // Load level-specific metrics
    if (this.currentLevel.initialMetrics) {
      Object.assign(this.metrics, this.currentLevel.initialMetrics);
    }
    
    return true;
  }
  
  /**
   * Atualiza posição do jogador
   */
  updatePlayerPosition(deltaTime) {
    const speed = this.player.speed;
    
    if (this.movement.up) this.player.y -= speed;
    if (this.movement.down) this.player.y += speed;
    if (this.movement.left) this.player.x -= speed;
    if (this.movement.right) this.player.x += speed;
  }
  
  /**
   * Limpa posição do jogador dentro do canvas
   */
  clampPlayerToCanvas() {
    const size = this.player.size;
    this.player.x = Math.max(size, Math.min(this.canvas.width - size, this.player.x));
    this.player.y = Math.max(size, Math.min(this.canvas.height - size, this.player.y));
  }
  
  /**
   * Atualiza métrica de limpeza do rio
   */
  cleanRiver() {
    this.metrics.riverCleanliness = 1;
    this.player.xp += 10;
    this.levelScore += 50;
    
    const positions = this.currentLevel?.specialPositions || [];
    for (const pos of positions) {
      this.effects.push({
        type: 'heal',
        x: pos.x + 32,
        y: pos.y + 32,
        duration: 1000,
        startTime: performance.now()
      });
    }
    
    console.log('✓ Rio limpo! Água restaurada.');
  }
  
  /**
   * Apaga um foco de incêndio
   */
  extinguishFire(area) {
    this.metrics.forestHealth = Math.min(1, this.metrics.forestHealth + 0.05);
    this.player.xp += 5;
    this.levelScore += 25;
    
    if (area && area.x !== undefined && area.y !== undefined) {
      this.effects.push({
        type: 'success',
        x: area.x + 32,
        y: area.y + 32,
        duration: 800,
        startTime: performance.now()
      });
    }
  }
  
  /**
   * Aplica política de energia limpa
   */
  applyPolicy(policyName) {
    if (policyName === 'energia_limpa') {
      this.metrics.co2Level = Math.max(0, this.metrics.co2Level - 30);
      this.player.xp += 20;
      this.levelScore += 75;
    }
    
    const positions = this.currentLevel?.specialPositions || [];
    for (const pos of positions) {
      this.effects.push({
        type: 'success',
        x: pos.x + 32,
        y: pos.y + 32,
        duration: 1000,
        startTime: performance.now()
      });
    }
    
    console.log('✓ Política de energia limpa aplicada! CO₂ reduzido.');
  }
  
  /**
   * Reseta movimento
   */
  resetMovement() {
    this.movement = { up: false, down: false, left: false, right: false };
  }
  
  /**
   * Obtém o nível atual
   */
  getCurrentLevel() {
    return this.currentLevel;
  }
  
  /**
   * Obtém score atual
   */
  getScore() {
    return this.levelScore;
  }
  
  /**
   * Obtém métrica de progresso
   */
  getMetric(name) {
    return this.metrics[name] || 0;
  }
}
