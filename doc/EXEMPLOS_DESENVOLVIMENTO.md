# 💡 Exemplos de Desenvolvimento — Sistema de Interatividade BioCode

Este arquivo contém exemplos práticos de como usar e estender o sistema de interatividade.

---

## 📖 Índice

1. [Criar Entidades Simples](#criar-entidades-simples)
2. [Entidades com Callbacks Customizados](#entidades-com-callbacks)
3. [Modificar Métricas](#modificar-métricas)
4. [Efeitos Visuais](#efeitos-visuais)
5. [NPCs com Diálogos](#npcs-com-diálogos)
6. [Desafios Interativos](#desafios-interativos)
7. [Debug e Troubleshooting](#debug-e-troubleshooting)

---

## Criar Entidades Simples

### Exemplo 1: Árvore Básica

```javascript
// Em level config
{
  x: 100,
  y: 80,
  width: 50,
  height: 70,
  type: 'tree',
  config: {
    message: '🌳 Árvore Antiga',
    reward: 10
  }
}
```

**Resultado**: Entidade que dá 10 XP ao interagir, sem efeito adicional.

### Exemplo 2: Água com Efeito

```javascript
{
  x: 50,
  y: 320,
  width: 280,
  height: 100,
  type: 'river',
  config: {
    message: '💧 Rio Limpo',
    reward: 15,
    visualEffect: 'heal'  // Partículas verdes
  }
}
```

**Resultado**: Água que gera partículas verdes ao interagir.

---

## Entidades com Callbacks Customizados

### Exemplo 3: Casa com Diálogo

```javascript
{
  x: 150,
  y: 100,
  width: 60,
  height: 50,
  type: 'house',
  config: {
    message: '🏠 Casa da Avó',
    reward: 5,
    onInteract: function() {
      // Mostrar diálogo customizado
      updateDialog('Avó: "Cuide bem deste rio, neto!"');
      
      // Modificar métrica
      gameState.metrics.riverCleanliness += 0.05;
      
      // Log para debug
      console.log('Casa interagida:', gameState.metrics.riverCleanliness);
    }
  }
}
```

**Resultado**: Ao interagir, exibe diálogo, modifica métrica, e loga no console.

### Exemplo 4: Fábrica com Múltiplas Ações

```javascript
{
  x: 180,
  y: 120,
  width: 60,
  height: 80,
  type: 'factory',
  config: {
    message: '🏭 Fábrica de Celulose',
    reward: 20,
    canInteractMultiple: true,  // Pode interagir múltiplas vezes
    visualEffect: 'fire',       // Partículas vermelhas
    onInteract: function() {
      // Efeito imediato
      gameState.metrics.co2Level -= 10;
      gameState.metrics.riverCleanliness -= 0.1;  // Prejudica o rio
      
      // Narrativa contextual
      if (gameState.metrics.co2Level < 20) {
        updateDialog('Fábrica: "Convertemos para energia limpa!"');
      } else {
        updateDialog('Fábrica: "Ainda precisamos fazer mais..."');
      }
    }
  }
}
```

**Resultado**: Fábrica que pode ser interagida múltiplas vezes, com narrativa dinâmica.

---

## Modificar Métricas

### Exemplo 5: Aumentar Saúde da Floresta

```javascript
// Callback simples
onInteract: function() {
  gameState.metrics.forestHealth = Math.min(1, 
    gameState.metrics.forestHealth + 0.1  // Max 100%
  );
}
```

### Exemplo 6: Reduzir CO₂ Gradualmente

```javascript
onInteract: function() {
  // Reduzir até mínimo 0
  gameState.metrics.co2Level = Math.max(0, 
    gameState.metrics.co2Level - 25  // Min 0
  );
  
  // Feedback visual
  addEffect(
    gameState.interaction.nearestEntity.x,
    gameState.interaction.nearestEntity.y,
    '✅ -25 CO₂',
    'success'
  );
}
```

### Exemplo 7: Verificar Limiar

```javascript
onInteract: function() {
  const rio = gameState.metrics.riverCleanliness;
  
  if (rio < 0.3) {
    updateDialog('Rio: "Estou muito poluído, por favor me ajude!"');
    gameState.metrics.riverCleanliness += 0.2;
  } else if (rio < 0.7) {
    updateDialog('Rio: "Melhorando, mas ainda há muito para fazer."');
    gameState.metrics.riverCleanliness += 0.1;
  } else {
    updateDialog('Rio: "Obrigado! Agora respiro livremente."');
  }
}
```

---

## Efeitos Visuais

### Exemplo 8: Usar Efeitos Predefinidos

```javascript
// Efeito heal (partículas verdes)
config: {
  visualEffect: 'heal',
  onInteract: function() { }
}

// Efeito fire (partículas vermelhas)
config: {
  visualEffect: 'fire',
  onInteract: function() { }
}

// Efeito gold (partículas douradas, padrão)
config: {
  visualEffect: null,  // ou omitir
  onInteract: function() { }
}
```

### Exemplo 9: Criar Efeito Customizado

```javascript
onInteract: function() {
  const entity = gameState.interaction.nearestEntity;
  const x = entity.x + entity.width / 2;
  const y = entity.y + entity.height / 2;
  
  // Criar 20 partículas azuis
  for (let i = 0; i < 20; i++) {
    const angle = (i / 20) * Math.PI * 2;
    const speed = 3;
    gameState.particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 50,
      maxLife: 50,
      size: 6,
      color: '#00BFFF'  // Azul céu
    });
  }
}
```

---

## NPCs com Diálogos

### Exemplo 10: NPC Simples

```javascript
{
  x: 250,
  y: 150,
  width: 40,
  height: 40,
  type: 'animal',
  config: {
    message: '🦅 Harpia Real',
    reward: 8,
    canInteractMultiple: true,
    onInteract: function() {
      updateDialog('Harpia: "Você é o guardião que procurávamos!"');
    }
  }
}
```

### Exemplo 11: NPC com Estado

```javascript
// Usar uma variável global para rastrear estado
window.indigenousElderTalked = window.indigenousElderTalked || false;

{
  x: 300,
  y: 200,
  width: 30,
  height: 30,
  type: 'npc',
  config: {
    message: '👴 Ancião Indígena',
    reward: 15,
    canInteractMultiple: true,
    onInteract: function() {
      if (!window.indigenousElderTalked) {
        updateDialog('Ancião: "Bem-vindo à floresta. Deve protegê-la."');
        window.indigenousElderTalked = true;
      } else {
        updateDialog('Ancião: "Como vai sua missão?"');
      }
    }
  }
}
```

### Exemplo 12: NPC com Múltiplas Falas

```javascript
// Array de diálogos
const dialogos = [
  'Pesquisador: "Ótimas descobertas aqui!"',
  'Pesquisador: "A biodiversidade é impressionante."',
  'Pesquisador: "Devemos publicar esses dados."'
];

{
  x: 350,
  y: 250,
  width: 35,
  height: 35,
  type: 'npc',
  config: {
    message: '🔬 Pesquisador',
    reward: 10,
    canInteractMultiple: true,
    onInteract: function() {
      // Pegar índice de interação
      const index = Array.from(gameState.interactedEntities).indexOf(this);
      const dialog = dialogos[Math.min(index, dialogos.length - 1)];
      updateDialog(dialog);
    }
  }
}
```

---

## Desafios Interativos

### Exemplo 13: Desafio de Timing

```javascript
window.poluicaoFocoClicks = 0;

{
  x: 200,
  y: 50,
  width: 30,
  height: 30,
  type: 'pollution',
  config: {
    message: '💨 Clique 3x para dispersar',
    reward: 0,  // Sem recompensa no clique
    canInteractMultiple: true,
    onInteract: function() {
      window.poluicaoFocoClicks++;
      
      if (window.poluicaoFocoClicks < 3) {
        addEffect(this.x, this.y, 
          `${3 - window.poluicaoFocoClicks} cliques restantes`, 'warning');
      } else {
        // Completado!
        addEffect(this.x, this.y, 'Poluição dispersada!', 'success');
        gameState.player.xp += 20;
        gameState.metrics.co2Level -= 20;
        window.poluicaoFocoClicks = 0;
      }
    }
  }
}
```

### Exemplo 14: Puzzle de Descoberta

```javascript
window.plantasDiscovidas = new Set();

const plantas = [
  { x: 100, y: 80, nome: 'Ipê Roxo' },
  { x: 200, y: 100, nome: 'Castanheira' },
  { x: 300, y: 90, nome: 'Açaí' }
];

// Para cada planta:
{
  x: plantas[i].x,
  y: plantas[i].y,
  width: 50,
  height: 70,
  type: 'tree',
  config: {
    message: `🌳 ${plantas[i].nome}`,
    reward: 10,
    canInteractMultiple: true,
    onInteract: function() {
      window.plantasDiscovrias.add(plantas[i].nome);
      
      if (window.plantasDiscobiertas.size === 3) {
        updateDialog('Parabéns! Descobriu todas as plantas!');
        gameState.player.xp += 50;
      }
    }
  }
}
```

---

## Debug e Troubleshooting

### Exemplo 15: Log de Entidade Interagida

```javascript
onInteract: function() {
  const e = gameState.interaction.nearestEntity;
  console.log({
    tipo: e.type,
    posicao: { x: e.x, y: e.y },
    distancia: getDistance(
      gameState.player.x + gameState.player.size / 2,
      gameState.player.y + gameState.player.size / 2,
      e.x + e.width / 2,
      e.y + e.height / 2
    ),
    metrics: gameState.metrics
  });
}
```

### Exemplo 16: Verificar Colisão

```javascript
// No console do navegador
checkCollision(gameState.player, gameState.entities[0])  // true/false
gameState.entities[0]  // Ver todas as propriedades da entidade
gameState.interaction.nearestEntity  // Entidade mais próxima
```

### Exemplo 17: Testar Distância

```javascript
// No console
const p = gameState.player;
const e = gameState.entities[0];
const dist = getDistance(
  p.x + p.size/2, p.y + p.size/2,
  e.x + e.width/2, e.y + e.height/2
);
console.log(`Distância: ${dist.toFixed(1)}px (range: 40px)`);
```

---

## Padrão Completo: Entidade Avançada

```javascript
// Exemplo completo com todos os recursos
{
  x: 150,
  y: 180,
  width: 60,
  height: 80,
  type: 'renewable',
  config: {
    message: '☀️ Parque Solar Comunitário',
    reward: 25,
    canInteractMultiple: true,
    visualEffect: 'heal',
    
    onInteract: function() {
      const entity = gameState.interaction.nearestEntity;
      
      // 1. Modificar métricas
      gameState.metrics.co2Level = Math.max(0, 
        gameState.metrics.co2Level - 30
      );
      
      // 2. Mostrar diálogo
      updateDialog('Técnico: "Energia limpa alimentando a comunidade!"');
      
      // 3. Dar recompensa (já feita pelo sistema, mas pode ser extra)
      gameState.levelScore += 10;
      
      // 4. Criar efeito extra
      createInteractionEffect(
        entity.x + entity.width / 2,
        entity.y + entity.height / 2,
        'heal'
      );
      
      // 5. Log para debug
      console.log('Parque Solar ativado:', {
        co2: gameState.metrics.co2Level,
        score: gameState.levelScore,
        timestamp: new Date().toLocaleTimeString()
      });
      
      // 6. Verificar vitória
      if (gameState.metrics.co2Level === 0) {
        updateDialog('🎉 CO₂ zerado! Você salvou o planeta!');
      }
    }
  }
}
```

---

## Dicas Importantes

### ✅ Boas Práticas

1. **Use `Math.min()` e `Math.max()`** para limitar valores:
   ```javascript
   value = Math.min(1, value + 0.1)  // Max 1
   value = Math.max(0, value - 0.1)  // Min 0
   ```

2. **Sempre adicione mensagens** para feedback:
   ```javascript
   addEffect(x, y, 'Mensagem', 'success')
   updateDialog('Texto para o jogador')
   ```

3. **Use `canInteractMultiple`** para controlar reuso:
   ```javascript
   canInteractMultiple: true   // Pode clicar múltiplas vezes
   canInteractMultiple: false  // Só uma vez
   ```

4. **Customize rewards** conforme importância:
   ```javascript
   reward: 5    // Pequeno item
   reward: 20   // Meio termo
   reward: 50   // Boss/objetivo importante
   ```

### ⚠️ Erros Comuns

❌ **Esquecer de limpar efeitos**:
```javascript
// Errado
onInteract: function() {
  gameState.particles.push(...) // Sem limite
}

// Certo
onInteract: function() {
  createInteractionEffect(...)  // Já gerencia vida útil
}
```

❌ **Não testar distância**:
```javascript
// Errado - sempre interagir, mesmo longe
onInteract: function() { ... }

// Certo - verificar proximidade dentro do callback se necessário
if (gameState.interaction.isNearEntity) {
  interactWithEntity();
}
```

❌ **Modificar metrics fora do range**:
```javascript
// Errado
riverCleanliness += 1.5  // Ultrapassa máximo 1

// Certo
riverCleanliness = Math.min(1, riverCleanliness + 0.5)
```

---

## Recursos Adicionais

- 📖 [SISTEMA_INTERATIVIDADE.md](./SISTEMA_INTERATIVIDADE.md) — Documentação completa
- 📋 [CHANGELOG_v3.md](./CHANGELOG_v3.md) — Histórico de mudanças
- 🎮 [main.js](./scripts/main.js) — Código-fonte principal
- 🗺️ [level1_belem.js](./scripts/level1_belem.js) — Exemplo de configuração

---

**Divirta-se criando entidades interativas!** 🎮✨
