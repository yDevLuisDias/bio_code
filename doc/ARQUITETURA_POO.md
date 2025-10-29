# 🏗️ Refatoração POO — Arquitetura Modular do BioCode

## 📋 Resumo

O arquivo `main.js` (1489 linhas) foi fragmentado em **5 módulos POO** sem afetar o jogo:

- **GameState.js** — Gerencia estado do jogo (player, metrics, entities)
- **Renderer.js** — Toda lógica de renderização (draw, effects, particles, HUD)
- **InputHandler.js** — Gerencia input do usuário (teclado, eventos)
- **LevelManager.js** — Gerencia níveis, validação de código, progressão
- **GameEngine.js** — Orquestrador principal (loop, integração de componentes)

## 🎯 Benefícios

| Benefício | Descrição |
|-----------|-----------|
| **Manutenibilidade** | Cada classe tem responsabilidade única |
| **Reutilização** | Componentes podem ser usados em outros projetos |
| **Testabilidade** | Mais fácil testar cada módulo isoladamente |
| **Escalabilidade** | Adicionar features sem quebrar código existente |
| **Documentação** | Cada classe é auto-documentada |

## 📁 Estrutura de Pastas

```
scripts/
├── main.js                    # Arquivo legado (compatibilidade)
├── game-state.js              # ✨ NEW: Estado centralizado
├── renderer.js                # ✨ NEW: Renderização
├── input-handler.js           # ✨ NEW: Input/Eventos
├── level-manager.js           # ✨ NEW: Níveis e Validação
├── game-engine.js             # ✨ NEW: Orquestrador
├── level1_belem.js            # Config Nível 1
├── level2_amazonia.js         # Config Nível 2
├── level3_saopaulo.js         # Config Nível 3
└── code-panel-enhanced.js     # Componente de painel
```

## 🔧 Como Cada Classe Funciona

### 1. **GameState.js** (Encapsulamento de Estado)

```javascript
class GameState {
  constructor() {
    this.player = { x, y, size, speed, xp };
    this.metrics = { riverCleanliness, forestHealth, co2Level };
    this.entities = [];
    this.effects = [];
    this.particles = [];
    // ... tudo em um lugar
  }
  
  // Métodos públicos
  loadLevel(levelId)
  updatePlayerPosition(deltaTime)
  cleanRiver()
  extinguishFire(area)
  applyPolicy(policyName)
}
```

**Responsabilidades:**
- ✅ Armazena estado do jogador
- ✅ Gerencia métricas do mundo
- ✅ Controla entidades e efeitos
- ✅ Fornece métodos para alterar estado

### 2. **Renderer.js** (Renderização Desacoplada)

```javascript
class Renderer {
  constructor(gameState) {
    this.game = gameState;
    this.assetMap = {};
  }
  
  loadAssets()
  render()                      // Frame principal
  drawWaterLevel()              // Renderiza Belém
  drawForestLevel()             // Renderiza Amazônia
  drawCityLevel()               // Renderiza São Paulo
  drawPlayer()
  drawEntities()
  drawEffects()
  drawParticles()
  updateHud()
}
```

**Responsabilidades:**
- ✅ Carrega e gerencia assets SVG
- ✅ Renderiza cenários por tipo
- ✅ Desenha jogador, entidades, efeitos
- ✅ Atualiza HUD a cada frame

### 3. **InputHandler.js** (Eventos Centralizados)

```javascript
class InputHandler {
  constructor(gameState) {
    this.game = gameState;
  }
  
  bindInput()                   // Setup dos event listeners
  onKeyDown(e)
  onKeyUp(e)
  setMovement(key, active)
  toggleCodePanel()
  cycleLevel()
  switchLevel(levelId)
  hideSplashScreen()
}
```

**Responsabilidades:**
- ✅ Gerencia teclado (arrow keys, WASD, U, Enter)
- ✅ Controla painel de código
- ✅ Navega entre níveis
- ✅ Mostra/esconde splash screen

### 4. **LevelManager.js** (Progressão e Validação)

```javascript
class LevelManager {
  constructor(gameState) {
    this.game = gameState;
  }
  
  registerLevels()              // Carrega config dos 3 níveis
  validateCode(code, patterns)  // Valida padrões (IF, FOR, etc)
  getHintsMap()                 // Dicas de erro educativas
  updateTutorial()              // Diálogo progressivo
  advanceTutorial()
  getLevelTips()                // Dicas do nível atual
  displayRotatingTip()
  getExpectedPatterns()
}
```

**Responsabilidades:**
- ✅ Registra e gerencia 3 níveis
- ✅ Valida código com regex (modo 'all' ou 'any')
- ✅ Fornece feedback educativo
- ✅ Gerencia narrativa do jogo

### 5. **GameEngine.js** (Orquestrador Principal)

```javascript
class GameEngine {
  constructor() {
    this.game = new GameState();
    this.renderer = new Renderer(this.game);
    this.input = new InputHandler(this.game);
    this.levels = new LevelManager(this.game);
  }
  
  init()                        // Setup inicial
  loop(timestamp)               // Game loop (60fps)
  update(deltaTime)             // Atualiza lógica
  render()                      // Renderiza frame
  start()
  stop()
  loadLevel(levelId)
  executeCode()                 // Executa código do painel
}
```

**Responsabilidades:**
- ✅ Inicializa todos os componentes
- ✅ Mantém game loop com requestAnimationFrame
- ✅ Coordena update → render
- ✅ Executa código do painel com sandbox

## 🔄 Fluxo de Dados

```
Input (teclado)
    ↓
InputHandler.setMovement()
    ↓
GameState.movement flags
    ↓
GameEngine.update()
    ↓
GameState.updatePlayerPosition()
    ↓
Renderer.render()
    ↓
Canvas (visual)
```

## 💾 Como Adicionar Funcionalidade

### Exemplo: Adicionar novo tipo de inimigo

```javascript
// 1. Adicione em level*.js
entities: [
  { type: 'enemy', x: 100, y: 150, interactive: true }
]

// 2. Adicione asset em Renderer.loadAssets()
'enemy': './assets/images/enemy.svg'

// 3. Adicione renderização em Renderer.drawEntities()
if (entity.type === 'enemy') {
  ctx.drawImage(asset, entity.x, entity.y, 48, 48);
}

// 4. Pronto! Sem mexer em main.js
```

### Exemplo: Adicionar nova métrica

```javascript
// 1. Em GameState.js
this.metrics = {
  riverCleanliness: 0,
  forestHealth: 0.5,
  co2Level: 100,
  biodiversity: 0.8  // ← Nova métrica
}

// 2. Em Renderer.updateMetricsDisplay()
<span title="Biodiversidade">🦋 ${biodiversity}%</span>

// 3. Pronto! Sistema atualizado
```

## 🧪 Testando a Refatoração

### Verificar se cada classe funciona:

```javascript
// No console do navegador:

// 1. Testar GameState
console.log(gameEngine.game.player);
console.log(gameEngine.game.metrics);

// 2. Testar Renderer
gameEngine.renderer.render();

// 3. Testar InputHandler
gameEngine.input.cycleLevel();

// 4. Testar LevelManager
console.log(gameEngine.levels.getExpectedPatterns());

// 5. Testar GameEngine
gameEngine.stop();
gameEngine.start();
```

## 📊 Comparação: Antes vs Depois

| Métrica | Antes | Depois |
|---------|-------|--------|
| **Arquivo principal** | 1489 linhas (main.js) | 5 arquivos modulares |
| **Responsabilidade** | Misturada | Separada (SRP) |
| **Testabilidade** | Difícil | Fácil |
| **Reutilização** | Baixa | Alta |
| **Documentação** | Inline | Classes com JSDoc |
| **Manutenção** | Cara | Barata |

## 🚀 Próximas Melhorias

```javascript
// Possíveis extensões:
class ParticleSystem { }     // Separar sistema de partículas
class EntityManager { }      // Gerenciar entidades complexas
class SoundManager { }       // Adicionar áudio
class SaveManager { }        // Persistência (localStorage)
class NetworkManager { }     // Multiplayer futuro
```

## ⚙️ Compatibilidade

O arquivo `main.js` legado ainda é carregado para compatibilidade. Funções globais como:
- `window.limparRio()`
- `window.apagarFoco()`
- `window.aplicarPolitica()`

Ainda funcionam através do gameEngine!

## 📖 Como Usar Este Código

1. **Desenvolvimento**: Edite o módulo específico (não main.js)
2. **Debug**: Use classes específicas no console
3. **Deploy**: Carregue todos os scripts em ordem (veja index.html)
4. **Extensão**: Herde das classes, não modifique diretamente

## 🎓 Aprendizado de POO

Este projeto demonstra:
- ✅ **Encapsulamento**: Cada classe protege seus dados
- ✅ **Responsabilidade Única**: Cada classe faz uma coisa bem
- ✅ **Composição**: GameEngine usa outras classes
- ✅ **Injeção de Dependência**: Componentes recebem gameState
- ✅ **Separação de Conceitos**: UI, lógica, input separados

---

**Refatoração concluída! O jogo funciona igual, mas o código é muito melhor! 🎉**
