# 👨‍💻 README para Desenvolvedores

## 🎯 Objetivo

Este documento descreve como trabalhar com o BioCode como desenvolvedor, estender funcionalidades e contribuir ao projeto.

## 🏗️ Arquitetura POO

O projeto foi refatorado em 5 módulos principais:

```
GameEngine (orquestrador)
    ├── GameState (estado)
    ├── Renderer (renderização)
    ├── InputHandler (eventos)
    └── LevelManager (níveis)
```

### Fluxo de Dados

```
Teclado → InputHandler → GameState → GameEngine → Renderer → Canvas
```

## 📂 Estrutura de Arquivos

```
scripts/
├── game-state.js          Classe de estado centralizado
├── renderer.js            Classe de renderização
├── input-handler.js       Classe de input/eventos
├── level-manager.js       Classe de níveis e validação
├── game-engine.js         ⭐ Classe orquestradora (comece aqui)
├── level1_belem.js        Configuração do nível 1
├── level2_amazonia.js     Configuração do nível 2
├── level3_saopaulo.js     Configuração do nível 3
├── code-panel-enhanced.js Componente de painel de código
└── main.js                Arquivo legado (compatibilidade)
```

## 🚀 Quick Start para Desenvolvimento

### 1. Entender a Arquitetura (15 min)

```bash
# Leia estes arquivos em ordem:
1. doc/ARQUITETURA_POO.md       # Visão geral
2. scripts/game-engine.js       # Orquestrador
3. scripts/game-state.js        # Estado
```

### 2. Debug no Console (5 min)

```javascript
// Abra DevTools (F12) e execute:

// Ver estado atual
console.log(gameEngine.game);

// Alterar nível programaticamente
gameEngine.loadLevel('level2_amazonia');

// Testar métodos
gameEngine.game.cleanRiver();
gameEngine.game.player.xp += 100;

// Ver métricas
console.log(gameEngine.game.metrics);
```

### 3. Modificar um Nível (30 min)

```javascript
// Abra scripts/level1_belem.js

// Exemplo: Adicionar nova entidade
entities: [
  {
    type: 'tree',
    x: 200, y: 200,
    interactive: false,
    color: '#228B22'
  },
  // ... suas entidades aqui
]

// Exemplo: Modificar narrativa
tutorial: [
  'Bem-vindo a Belém!',
  'O rio está poluído...',
  'Use IF para decidir o que fazer'
]

// Salve e recarregue no navegador (F5)
```

## 🔧 Tarefas Comuns

### Adicionar Nova Feature

**Template:**

```javascript
// 1. Crie scripts/minha-feature.js
class MinhaFeature {
  constructor(gameState) {
    this.game = gameState;
  }
  
  meuMetodo() {
    // Implementar
  }
}

// 2. Registre em scripts/game-engine.js
this.minhaFeature = new MinhaFeature(this.game);

// 3. Inclua em index.html
<script src="scripts/minha-feature.js"></script>

// 4. Use
gameEngine.minhaFeature.meuMetodo();
```

### Adicionar Nova Métrica

```javascript
// 1. Em scripts/game-state.js (constructor)
this.metrics.minhaMetrica = 0;

// 2. Crie método setter
setMinhaMetrica(value) {
  this.metrics.minhaMetrica = Math.min(1, value);
}

// 3. Em scripts/renderer.js (updateMetricsDisplay)
<span>Métrica: ${this.game.metrics.minhaMetrica}</span>

// 4. Pronto!
```

### Modificar Validação de Código

```javascript
// Em scripts/level-manager.js

validateCode(inputCode, expectedPatterns) {
  // mode: 'all' = todos os padrões devem estar
  // mode: 'any' = apenas um padrão precisa estar
  
  // Adicione suas regras customizadas aqui
}

// Em scripts/level*.js
expectedPatterns: {
  mode: 'all',
  patterns: ['if\\s*\\(', 'rio', 'sujo', 'limparRio']
}
```

## 🐛 Debugging

### Habilitar Modo Debug

```javascript
// No início de game-engine.js
const DEBUG = true;

// Ou no console
gameEngine.DEBUG = true;
```

### Pontos de Parada

```javascript
// Adicione em qualquer lugar
debugger;  // Pausará quando DevTools abrir

// Ou condicional
if (gameEngine.game.metrics.riverCleanliness < 0.5) {
  debugger;
}
```

### Logs Úteis

```javascript
// Rastrear estado
console.log('Player:', gameEngine.game.player);
console.log('Métricas:', gameEngine.game.metrics);

// Rastrear eventos
console.log('Key pressed:', event.key);
console.log('Entidade perto:', gameEngine.game.interaction.nearestEntity);

// Rastrear validação
console.log('Padrões esperados:', gameEngine.levels.getExpectedPatterns());
```

## 📊 Estrutura de Dados

### GameState

```javascript
{
  player: {
    x: number,        // Posição X
    y: number,        // Posição Y
    size: number,     // Tamanho do sprite
    speed: number,    // Velocidade
    xp: number        // Pontos de experiência
  },
  
  metrics: {
    riverCleanliness: 0-1,  // Limpeza do rio
    forestHealth: 0-1,      // Saúde da floresta
    co2Level: number        // Nível de CO₂
  },
  
  entities: [
    {
      type: string,           // 'tree', 'fire', 'npc', etc.
      x: number,
      y: number,
      interactive: boolean,
      // ... propriedades customizadas
    }
  ],
  
  effects: [
    {
      type: string,           // 'heal', 'success', etc.
      x: number,
      y: number,
      duration: number,
      startTime: number
    }
  ]
}
```

### Level Config

```javascript
{
  name: string,
  type: 'water' | 'forest' | 'city',
  goal: string,
  
  entities: [ { type, x, y, ... } ],
  specialPositions: [ { x, y } ],
  pollutionPositions: [ { x, y } ],
  
  tutorial: [ 'texto 1', 'texto 2', ... ],
  codeTips: [ 'dica 1', 'dica 2', ... ],
  
  expectedPatterns: {
    mode: 'all' | 'any',
    patterns: [ 'regex1', 'regex2', ... ]
  },
  
  initialMetrics: {
    riverCleanliness: 0-1,
    forestHealth: 0-1,
    co2Level: number
  }
}
```

## 🧪 Testes

### Teste Unitário Simples

```javascript
// No console, teste cada classe isoladamente

// GameState
const state = new GameState();
state.initCanvas(document.getElementById('game-canvas'));
console.assert(state.canvas !== null, 'Canvas não inicializado');

// Renderer
const renderer = new Renderer(state);
renderer.loadAssets();
console.assert(renderer.assetMap['player'] !== undefined, 'Asset não carregado');

// InputHandler
const input = new InputHandler(state);
input.setMovement('arrowup', true);
console.assert(state.movement.up === true, 'Movimento não definido');
```

### Teste de Integração

```javascript
// Teste todo o fluxo
gameEngine.loadLevel('level1_belem');
gameEngine.game.player.x = 300;
gameEngine.game.player.y = 200;
gameEngine.executeCode('if (rio === "sujo") { limparRio(); }');
console.log(gameEngine.game.metrics.riverCleanliness);
// Deve ser 1 se validação passar
```

## 📚 Referências de Código

### Acessar globais no console

```javascript
// Todas essas variáveis estão disponíveis:
window.gameEngine       // Instância do motor
window.level1_belem     // Configuração do nível
window.level2_amazonia  // Configuração do nível
window.level3_saopaulo  // Configuração do nível
```

### Exemplos de Extensão

```javascript
// Adicionar som (exemplo)
gameEngine.game.onSuccess = () => {
  new Audio('./assets/sounds/success.mp3').play();
}

// Adicionar animação (exemplo)
gameEngine.renderer.addAnimation('player', {
  frames: [0, 1, 2],
  speed: 100
});

// Adicionar verificação customizada (exemplo)
gameEngine.levels.validateCode = function(code) {
  // Sua lógica
  return { valid: true, message: 'OK' };
}
```

## 🎓 Padrões de Design Usados

1. **MVC Pattern**: Model (GameState), View (Renderer), Controller (InputHandler)
2. **Observer Pattern**: Effects system
3. **Strategy Pattern**: Validação de código (different modes)
4. **Composite Pattern**: Entities com propriedades
5. **Singleton Pattern**: GameEngine é único

## 🚀 Performance

### Otimizações Aplicadas

- Debounce no painel de código (0.5s)
- Pooling de effects
- Cache de assets
- RequestAnimationFrame para loop (60fps)

### Possíveis Melhorias

```javascript
// 1. Web Workers para validação pesada
// 2. Canvas offscreen para double buffering
// 3. Sprite sheets ao invés de SVG individual
// 4. RequestIdleCallback para tasks baixa prioridade
```

## 📖 Documentação Relacionada

- **[ARQUITETURA_POO.md](./ARQUITETURA_POO.md)** — Detalhes técnicos
- **[GUIA_EXTENSAO_POO.md](./GUIA_EXTENSAO_POO.md)** — Exemplos práticos
- **[README.md](../README.md)** — Guia geral

## ❓ Perguntas Frequentes

**P: Posso modificar main.js?**
R: Evite. Se precisar adicionar funcionalidade, crie um novo módulo.

**P: Como testar mudanças?**
R: Modifique, salve, e recarregue o navegador (F5). Use F12 para DevTools.

**P: Quais navegadores suportam?**
R: Chrome, Firefox, Safari, Edge (ES6 classes, Canvas 2D, Promises).

**P: Posso adicionar multiplayer?**
R: Sim! Crie uma classe `NetworkManager` e integre no GameEngine.

**P: Como adicionar persistência?**
R: Crie `SaveManager` com localStorage (ver exemplos em GUIA_EXTENSAO_POO.md).

---

**Pronto para desenvolver! Divirta-se! 🚀**
