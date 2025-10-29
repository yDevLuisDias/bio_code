# 🔧 Guia Prático: Estendendo BioCode com POO

## 📌 Como Adicionar Recursos Sem Quebrar o Jogo

### Caso 1: Adicionar Nova Métrica (Ex: Biodiversidade)

**Passo 1:** Adicione ao GameState

```javascript
// Em scripts/game-state.js, dentro do constructor:
this.metrics = {
  riverCleanliness: 0,
  forestHealth: 0.5,
  co2Level: 100,
  biodiversity: 0.8  // ← NOVO
};
```

**Passo 2:** Crie método de atualização

```javascript
// Em scripts/game-state.js, adicione método:
increaseBiodiversity(amount = 0.1) {
  this.metrics.biodiversity = Math.min(1, this.metrics.biodiversity + amount);
  this.player.xp += 5;
  console.log('🦋 Biodiversidade aumentada!');
}
```

**Passo 3:** Exiba no HUD

```javascript
// Em scripts/renderer.js, no método updateMetricsDisplay():
<span title="Biodiversidade">🦋 ${Math.round(this.game.metrics.biodiversity * 100)}%</span>
```

**Passo 4:** Use em um nível

```javascript
// Em scripts/level2_amazonia.js, dentro do objeto level:
specialActions: [
  {
    trigger: 'plantarArvore',
    execute: () => {
      gameEngine.game.increaseBiodiversity(0.1);
    }
  }
]
```

**Resultado:** Nova métrica funciona sem alterar main.js! ✅

---

### Caso 2: Adicionar Novo Tipo de Entidade (Ex: NPC)

**Passo 1:** Registre o asset

```javascript
// Em scripts/renderer.js, no método loadAssets():
'npc': './assets/images/npc.svg',
'npc_happy': './assets/images/npc_happy.svg'
```

**Passo 2:** Adicione lógica de renderização

```javascript
// Em scripts/renderer.js, no método drawEntities():
if (entity.type === 'npc') {
  const sprite = entity.happy ? this.assetMap['npc_happy'] : this.assetMap['npc'];
  ctx.drawImage(sprite, entity.x, entity.y, 48, 48);
  
  // Draw nome acima
  if (entity.name) {
    ctx.fillStyle = '#000';
    ctx.font = '12px Arial';
    ctx.fillText(entity.name, entity.x, entity.y - 10);
  }
}
```

**Passo 3:** Defina em um nível

```javascript
// Em scripts/level1_belem.js:
entities: [
  {
    type: 'npc',
    name: 'Pescador Local',
    x: 150, y: 100,
    interactive: true,
    onInteract: () => {
      gameEngine.game.dialogBox.textContent = 'O rio é meu sustento!';
    }
  }
]
```

**Resultado:** NPC aparece no mapa interativamente! ✅

---

### Caso 3: Adicionar Novo Padrão de Validação

**Passo 1:** Adicione método ao LevelManager

```javascript
// Em scripts/level-manager.js:
validateAdvanced(code, patterns, options = {}) {
  const strictMode = options.strictMode || false;
  
  // Lógica customizada de validação
  if (strictMode) {
    // Validação rigorosa: sem comentários, sem espaços extras
    const normalized = code.replace(/\s+/g, ' ').trim();
    // ...
  }
  
  return this.validateCode(code, patterns);
}
```

**Passo 2:** Use em um nível

```javascript
// Em scripts/level3_saopaulo.js:
expectedPatterns: {
  mode: 'all',
  patterns: ['if\\s*\\(', 'co2', 'aplicarPolitica\\('],
  strictMode: true  // ← Usa validação rigorosa
}
```

**Resultado:** Validação customizada por nível! ✅

---

### Caso 4: Adicionar Sistema de Som

**Passo 1:** Crie classe SoundManager

```javascript
// Em scripts/sound-manager.js (NOVO):
class SoundManager {
  constructor() {
    this.sounds = {};
    this.enabled = true;
  }
  
  load(key, path) {
    const audio = new Audio(path);
    this.sounds[key] = audio;
  }
  
  play(key) {
    if (this.enabled && this.sounds[key]) {
      this.sounds[key].currentTime = 0;
      this.sounds[key].play().catch(e => console.warn('Som bloqueado:', e));
    }
  }
  
  toggle() {
    this.enabled = !this.enabled;
  }
}
```

**Passo 2:** Integre no GameEngine

```javascript
// Em scripts/game-engine.js, no constructor:
this.sounds = new SoundManager();
this.sounds.load('success', './assets/sounds/success.mp3');
this.sounds.load('error', './assets/sounds/error.mp3');
```

**Passo 3:** Use nos eventos

```javascript
// Em scripts/game-engine.js, no método executeCode():
if (validation.valid) {
  this.sounds.play('success');
  this.showCodeFeedback('✅ Código executado com sucesso!', true);
} else {
  this.sounds.play('error');
  this.showCodeFeedback(`❌ ${validation.message}`, false);
}
```

**Passo 4:** Inclua no HTML

```html
<script src="scripts/sound-manager.js"></script>
```

**Resultado:** Sistema de som integrado! ✅

---

### Caso 5: Adicionar Sistema de Save/Load

**Passo 1:** Crie classe SaveManager

```javascript
// Em scripts/save-manager.js (NOVO):
class SaveManager {
  static save(key, data) {
    localStorage.setItem(`biocode_${key}`, JSON.stringify(data));
  }
  
  static load(key, defaultValue = null) {
    const data = localStorage.getItem(`biocode_${key}`);
    return data ? JSON.parse(data) : defaultValue;
  }
  
  static saveProgress(levelId, score, xp) {
    this.save('lastLevel', levelId);
    this.save('totalXP', xp);
    this.save(`level_${levelId}`, { score, timestamp: Date.now() });
  }
  
  static getLastLevel() {
    return this.load('lastLevel', 'level1_belem');
  }
}
```

**Passo 2:** Use no GameEngine

```javascript
// Em scripts/game-engine.js, no método executeCode():
if (validation.valid) {
  // ... código existente ...
  
  // Salva progresso
  SaveManager.saveProgress(
    this.game.currentLevelId,
    this.game.levelScore,
    this.game.player.xp
  );
}
```

**Resultado:** Progresso salvo automaticamente! ✅

---

## 🎯 Padrão de Extensão (Template)

```javascript
// Sempre siga este padrão:

// 1. Crie arquivo novo
// scripts/nova-funcionalidade.js

class NovaFuncionalidade {
  constructor(gameState) {
    this.game = gameState;
  }
  
  // Métodos públicos
  metodoPublico() {
    // Implementar
  }
  
  // Métodos privados
  #metodoPrivado() {
    // Implementar
  }
}

// 2. Integre no GameEngine
// Em scripts/game-engine.js:
this.novaFunc = new NovaFuncionalidade(this.game);

// 3. Inclua no index.html
// <script src="scripts/nova-funcionalidade.js"></script>

// 4. Use
gameEngine.novaFunc.metodoPublico();
```

---

## ✅ Checklist de Boas Práticas

- [ ] Cada classe tem responsabilidade única
- [ ] Métodos recebem o mínimo de parâmetros possível
- [ ] Use injeção de dependência (passar gameState)
- [ ] Documente com JSDoc (comentários /\*\* \*/)
- [ ] Não modifique main.js (use modules novos)
- [ ] Teste isoladamente no console antes de integrar
- [ ] Use nomes descritivos (não use abreviações)

---

## 🚀 Exemplo Completo: Adicionar Medalhas

```javascript
// scripts/medal-system.js (NOVO)
class MedalSystem {
  constructor(gameState) {
    this.game = gameState;
    this.medals = new Set();
  }
  
  /**
   * Desbloqueia uma medalha
   * @param {string} medalId - ID da medalha
   */
  unlock(medalId) {
    if (!this.medals.has(medalId)) {
      this.medals.add(medalId);
      this.displayNotification(medalId);
      console.log(`🏅 Medalha desbloqueada: ${medalId}`);
    }
  }
  
  displayNotification(medalId) {
    const notification = document.createElement('div');
    notification.className = 'medal-notification';
    notification.textContent = `🏅 ${medalId}`;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 2000);
  }
  
  hasMedal(medalId) {
    return this.medals.has(medalId);
  }
}

// Em scripts/game-engine.js:
this.medals = new MedalSystem(this.game);

// Usar em level1_belem.js:
if (gameEngine.game.metrics.riverCleanliness === 1) {
  gameEngine.medals.unlock('rio_limpo');
}

// Em index.html:
<script src="scripts/medal-system.js"></script>
```

---

**Agora você tem um jogo modular, extensível e pronto para crescer! 🎉**
