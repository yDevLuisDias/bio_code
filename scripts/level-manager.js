/**
 * LevelManager.js - Gerenciamento de níveis e progressão
 * Encapsula: level loading, progression, validation
 */

class LevelManager {
  constructor(gameState) {
    this.game = gameState;
    this.levelConfigs = {};
  }
  
  /**
   * Registra todos os níveis
   */
  registerLevels() {
    if (typeof level1_belem !== 'undefined') {
      this.game.registerLevel('level1_belem', level1_belem);
    }
    if (typeof level2_amazonia !== 'undefined') {
      this.game.registerLevel('level2_amazonia', level2_amazonia);
    }
    if (typeof level3_saopaulo !== 'undefined') {
      this.game.registerLevel('level3_saopaulo', level3_saopaulo);
    }
  }
  
  /**
   * Valida código do jogador contra padrões esperados
   */
  validateCode(inputCode, expectedPatterns) {
    if (!expectedPatterns || expectedPatterns.length === 0) {
      return { valid: true, message: 'Nenhum padrão definido' };
    }
    
    const mode = expectedPatterns.mode || 'any';
    
    const matches = expectedPatterns.patterns.map(pattern => {
      try {
        const regex = new RegExp(pattern, 'i');
        return regex.test(inputCode);
      } catch (e) {
        console.error(`Padrão inválido: ${pattern}`, e);
        return false;
      }
    });
    
    // Modo 'all': todos os padrões devem corresponder (rigoroso)
    if (mode === 'all') {
      const allMatch = matches.every(m => m);
      
      if (!allMatch) {
        const hintsMap = this.getHintsMap();
        const failedIndex = matches.findIndex(m => !m);
        const hint = hintsMap[expectedPatterns.patterns[failedIndex]];
        
        return {
          valid: false,
          message: hint || `Falta: ${expectedPatterns.patterns[failedIndex]}`
        };
      }
    }
    // Modo 'any': pelo menos um padrão deve corresponder
    else {
      const anyMatch = matches.some(m => m);
      
      if (!anyMatch) {
        return {
          valid: false,
          message: 'Código não corresponde aos padrões esperados'
        };
      }
    }
    
    return { valid: true, message: 'Código validado!' };
  }
  
  /**
   * Obtém mapa de dicas de erros
   */
  getHintsMap() {
    return {
      'if\\s*\\(': 'Falta um IF: escreva if (condição) { ... }',
      'rio|river': 'Falta referência ao rio: use a variável "rio"',
      'floresta|area': 'Falta referência à floresta/área: use "floresta" ou "area"',
      'for\\s*\\(': 'Falta um FOR: escreva for (let i = 0; i < n; i++) { ... }',
      '\\bof\\b': 'Falta "of" no loop: escreva for (let item of array) { ... }',
      '===|==': 'Falta comparação ==: use == ou === para comparar',
      'sujo': 'Falta "sujo": verifique se rio === \'sujo\'',
      'limparRio': 'Falta chamada: execute limparRio()',
      'apagarFoco\\(': 'Falta chamada: execute apagarFoco(area)',
      'co2': 'Falta referência a CO₂: use a variável "co2"',
      '\\>\\s*\\d+|limite': 'Falta comparação: compare co2 > número ou co2 > limite',
      'aplicarPolitica\\(': 'Falta chamada: execute aplicarPolitica(\'energia_limpa\')'
    };
  }
  
  /**
   * Atualiza tutorial do nível
   */
  updateTutorial() {
    const level = this.game.currentLevel;
    if (!level || !level.tutorial) return;
    
    const tutorial = level.tutorial[this.game.tutorialIndex];
    if (tutorial) {
      this.updateDialog(tutorial);
    }
  }
  
  /**
   * Avança tutorial
   */
  advanceTutorial() {
    if (!this.game.currentLevel || !this.game.currentLevel.tutorial) return;
    
    const maxSteps = this.game.currentLevel.tutorial.length;
    this.game.tutorialIndex = (this.game.tutorialIndex + 1) % maxSteps;
    this.updateTutorial();
  }
  
  /**
   * Atualiza caixa de diálogo
   */
  updateDialog(message) {
    if (this.game.dialogBox) {
      this.game.dialogBox.textContent = message;
    }
  }
  
  /**
   * Obtém dicas educacionais do nível
   */
  getLevelTips() {
    if (!this.game.currentLevel) return [];
    
    return this.game.currentLevel.codeTips || [
      'Pista 1: Use um IF para condicionar',
      'Pista 2: Chame a função correta',
      'Pista 3: Verifique a sintaxe',
      'Pista 4: Console.log para debug',
      'Pista 5: Revise o objetivo'
    ];
  }
  
  /**
   * Exibe uma dica rotativa
   */
  displayRotatingTip() {
    const tips = this.getLevelTips();
    if (tips.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * tips.length);
    const tip = tips[randomIndex];
    
    const hintElement = this.game.hud.code;
    if (hintElement) {
      hintElement.textContent = tip;
    }
  }
  
  /**
   * Obtém expectativas de código para nível
   */
  getExpectedPatterns() {
    const level = this.game.currentLevel;
    if (!level || !level.expectedPatterns) return null;
    
    return {
      mode: level.expectedPatterns.mode || 'any',
      patterns: level.expectedPatterns.patterns || []
    };
  }
}
