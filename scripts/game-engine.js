/**
 * GameEngine.js - Orquestrador do jogo
 * Integra: GameState, Renderer, InputHandler, LevelManager
 * Gerencia o loop principal
 */

class GameEngine {
  constructor() {
    // Inicializa componentes
    this.game = new GameState();
    this.renderer = new Renderer(this.game);
    this.input = new InputHandler(this.game);
    this.levels = new LevelManager(this.game);
    
    // Referências da UI
    this.codePanel = document.getElementById('code-panel');
    this.codeInput = document.getElementById('code-input');
    this.executeButton = document.getElementById('execute-btn');
    
    // Sistema de interação
    this.attempCount = 0;
    this.maxAttempts = 5;
    
    // State
    this.isRunning = false;
    this.lastFrameTime = 0;
  }
  
  /**
   * Inicializa o jogo
   */
  init() {
    // Setup canvas
    const canvas = document.getElementById('game-canvas');
    if (!canvas) {
      console.error('Canvas não encontrado!');
      return false;
    }
    
    this.game.initCanvas(canvas);
    
    // Carrega assets
    this.renderer.loadAssets();
    
    // Registra níveis
    this.levels.registerLevels();
    
    // Bind input
    this.input.bindInput();
    
    // Setup code panel
    this.setupCodePanel();
    
    // Inicia primeiro nível (será chamado por splash screen)
    this.isRunning = true;
    
    console.log('🎮 GameEngine inicializado!');
    return true;
  }
  
  /**
   * Setup do painel de código
   */
  setupCodePanel() {
    if (!this.executeButton) return;
    
    this.executeButton.addEventListener('click', () => {
      this.executeCode();
    });
    
    // Ctrl+Enter para executar
    if (this.codeInput) {
      this.codeInput.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
          this.executeCode();
        }
      });
    }
  }
  
  /**
   * Executa código do painel
   */
  executeCode() {
    if (!this.codeInput) return;
    
    const code = this.codeInput.value.trim();
    
    if (!code) {
      this.showCodeFeedback('❌ Código vazio!', false);
      return;
    }
    
    // Valida padrão
    const patterns = this.levels.getExpectedPatterns();
    const validation = this.levels.validateCode(code, patterns);
    
    if (!validation.valid) {
      this.attempCount++;
      this.showCodeFeedback(`❌ ${validation.message}`, false);
      
      if (this.attempCount >= this.maxAttempts) {
        this.showCodeFeedback('💡 Veja o exemplo com "Ver Exemplo"', false);
      }
      return;
    }
    
    // Executa código
    try {
      // Cria contexto de execução seguro
      const sandbox = {
        rio: 'sujo',
        floresta: this.game.currentLevel.entities.filter(e => e.type === 'tree'),
        area: this.game.currentLevel.entities.filter(e => e.type === 'fire'),
        co2: this.game.metrics.co2Level,
        limite: 80,
        limparRio: () => this.game.cleanRiver(),
        apagarFoco: (a) => this.game.extinguishFire(a),
        apagarFocoAll: () => {
          const areas = this.game.currentLevel.entities.filter(e => e.type === 'fire');
          areas.forEach(a => this.game.extinguishFire(a));
        },
        aplicarPolitica: (name) => this.game.applyPolicy(name),
        console: { log: (...args) => console.log(...args) }
      };
      
      // Executa em contexto restrito
      const func = new Function(...Object.keys(sandbox), code);
      func(...Object.values(sandbox));
      
      this.showCodeFeedback('✅ Código executado com sucesso!', true);
      this.attempCount = 0;
      
      // Limpa painel após sucesso
      setTimeout(() => {
        if (this.codePanel) {
          this.codePanel.style.display = 'none';
        }
      }, 500);
      
    } catch (error) {
      this.showCodeFeedback(`❌ Erro: ${error.message}`, false);
    }
  }
  
  /**
   * Exibe feedback do código
   */
  showCodeFeedback(message, isSuccess) {
    const feedback = document.getElementById('code-feedback');
    if (!feedback) return;
    
    feedback.textContent = message;
    feedback.style.color = isSuccess ? '#4CAF50' : '#FF5252';
    
    setTimeout(() => {
      feedback.textContent = '';
    }, 3000);
  }
  
  /**
   * Loop principal
   */
  loop = (timestamp) => {
    if (!this.isRunning) return;
    
    const deltaTime = (timestamp - this.lastFrameTime) / 1000;
    this.lastFrameTime = timestamp;
    
    // Update
    this.update(deltaTime);
    
    // Render
    this.render();
    
    // Request next frame
    requestAnimationFrame(this.loop);
  }
  
  /**
   * Atualiza lógica do jogo
   */
  update(deltaTime) {
    if (!this.game.currentLevel) return;
    
    // Update jogador
    this.game.updatePlayerPosition(deltaTime);
    this.game.clampPlayerToCanvas();
    
    // Update interação
    this.updateInteraction();
    
    // Update partículas
    this.updateParticles(deltaTime);
    
    // Update HUD
    this.renderer.updateHud();
  }
  
  /**
   * Atualiza sistema de interação
   */
  updateInteraction() {
    const player = this.game.player;
    const range = this.game.interaction.range;
    
    let nearestDist = Infinity;
    let nearest = null;
    
    for (const entity of this.game.entities) {
      const dx = player.x - (entity.x + 24);
      const dy = player.y - (entity.y + 24);
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = entity;
      }
    }
    
    if (nearestDist < range) {
      this.game.interaction.nearestEntity = nearest;
      this.game.interaction.isNearEntity = true;
    } else {
      this.game.interaction.nearestEntity = null;
      this.game.interaction.isNearEntity = false;
    }
  }
  
  /**
   * Atualiza partículas
   */
  updateParticles(deltaTime) {
    for (let i = this.game.particles.length - 1; i >= 0; i--) {
      const p = this.game.particles[i];
      
      p.x += p.vx * deltaTime;
      p.y += p.vy * deltaTime;
      p.alpha -= deltaTime;
      
      if (p.alpha <= 0) {
        this.game.particles.splice(i, 1);
      }
    }
  }
  
  /**
   * Renderiza frame
   */
  render() {
    if (!this.game.ctx) return;
    
    this.renderer.render();
  }
  
  /**
   * Inicia o jogo
   */
  start() {
    if (!this.isRunning) {
      this.isRunning = true;
      this.lastFrameTime = performance.now();
      requestAnimationFrame(this.loop);
    }
  }
  
  /**
   * Para o jogo
   */
  stop() {
    this.isRunning = false;
  }
  
  /**
   * Carrega um nível
   */
  loadLevel(levelId) {
    if (this.game.loadLevel(levelId)) {
      this.levels.updateTutorial();
      this.levels.displayRotatingTip();
      this.attempCount = 0;
      return true;
    }
    return false;
  }
}

// Instância global do engine
let gameEngine = null;

// Inicializa quando DOM está pronto
document.addEventListener('DOMContentLoaded', () => {
  gameEngine = new GameEngine();
  gameEngine.init();
  gameEngine.start();
});
