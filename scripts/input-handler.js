/**
 * InputHandler.js - Gerenciamento de input do usuário
 * Encapsula: keyboard, mouse, eventos
 */

class InputHandler {
  constructor(gameState) {
    this.game = gameState;
    this.keyMap = {};
  }
  
  /**
   * Inicializa listeners de input
   */
  bindInput() {
    document.addEventListener('keydown', (e) => this.onKeyDown(e));
    document.addEventListener('keyup', (e) => this.onKeyUp(e));
    document.addEventListener('keypress', (e) => this.onKeyPress(e));
    
    // Botão de inicialização (splash screen)
    const startButton = document.getElementById('btn-start');
    if (startButton) {
      startButton.addEventListener('click', () => this.hideSplashScreen());
    }
  }
  
  /**
   * Trata evento de tecla pressionada
   */
  onKeyDown(e) {
    this.setMovement(e.key, true);
    
    if (e.key === 'u' || e.key === 'U') {
      this.toggleCodePanel();
    }
    
    if (e.key === 'Enter') {
      this.cycleLevel();
    }
  }
  
  /**
   * Trata evento de tecla liberada
   */
  onKeyUp(e) {
    this.setMovement(e.key, false);
  }
  
  /**
   * Trata evento de tecla pressionada (para caracteres)
   */
  onKeyPress(e) {
    // Placeholder para eventos de prensa de tecla
  }
  
  /**
   * Define flag de movimento
   */
  setMovement(key, active) {
    key = key.toLowerCase();
    
    if (key === 'arrowup' || key === 'w') {
      this.game.movement.up = active;
    } else if (key === 'arrowdown' || key === 's') {
      this.game.movement.down = active;
    } else if (key === 'arrowleft' || key === 'a') {
      this.game.movement.left = active;
    } else if (key === 'arrowright' || key === 'd') {
      this.game.movement.right = active;
    }
  }
  
  /**
   * Alterna painel de código
   */
  toggleCodePanel() {
    const codePanel = document.getElementById('code-panel');
    const codeInput = document.getElementById('code-input');
    
    if (codePanel) {
      const isOpen = codePanel.style.display === 'block';
      codePanel.style.display = isOpen ? 'none' : 'block';
      
      if (!isOpen && codeInput) {
        codeInput.focus();
      }
    }
  }
  
  /**
   * Cicla para próximo nível (dev)
   */
  cycleLevel() {
    const levelOrder = ['level1_belem', 'level2_amazonia', 'level3_saopaulo'];
    const currentIndex = levelOrder.indexOf(this.game.currentLevelId);
    const nextIndex = (currentIndex + 1) % levelOrder.length;
    
    this.switchLevel(levelOrder[nextIndex]);
  }
  
  /**
   * Muda para um nível específico
   */
  switchLevel(levelId) {
    if (this.game.loadLevel(levelId)) {
      console.log(`Nível carregado: ${levelId}`);
    }
  }
  
  /**
   * Esconde splash screen
   */
  hideSplashScreen() {
    const splashScreen = document.getElementById('splash-screen');
    if (splashScreen) {
      splashScreen.style.display = 'none';
      
      // Inicia nível padrão
      this.switchLevel('level1_belem');
    }
  }
}
