(function () {
  window.levelConfigs = window.levelConfigs || [];

  window.levelConfigs.push({
    id: "level2",
    name: "Amazônia",
    goal: "Apagar focos de incêndio — Vilões: garimpeiro e pecuaristas ilegais",
    codeHint: "for (let area of floresta)\n { apagarFoco(area); }",
    codeTips: [
      "💡 FOR: repita uma ação múltiplas vezes",
      "🔄 for...of itera sobre cada elemento",
      "📋 let area = cada item processado",
      "🎯 Repetição economiza código",
      "🌳 Estruture: for (let X of lista) { ação; }"
    ],
    theme: "Preservação e biodiversidade",
    mapPalette: {
      ground: "#195b3e",
      water: "#0f3d3e",
      special: "#ffb347"
    },
    ambientType: 'amazonia',
    specialPositions: [ {x:80,y:220}, {x:420,y:260}, {x:540,y:200} ],
    entities: [
      // Árvores interativas (pontos de interesse)
      {
        x: 50, y: 80, width: 28, height: 40,
        type: 'tree_acai',
        config: {
          message: '🌳 Castanheira — 500 anos de idade',
          reward: 12,
          canInteractMultiple: true,
          onInteract: function() {
            updateDialog('Esta árvore alimenta muitas espécies. Cutias espalham suas sementes.');
            gameState.metrics.forestHealth = Math.min(1, gameState.metrics.forestHealth + 0.08);
          }
        }
      },
      {
        x: 380, y: 100, width: 28, height: 40,
        type: 'tree_acai',
        config: {
          message: '🌳 Ipê-roxo — resistente e sagrado',
          reward: 12,
          canInteractMultiple: true,
          onInteract: function() {
            updateDialog('Você é a sentinela da floresta. Suas flores atraem polinizadores na seca.');
            gameState.metrics.forestHealth = Math.min(1, gameState.metrics.forestHealth + 0.08);
          }
        }
      },
      {
        x: 500, y: 120, width: 28, height: 40,
        type: 'tree_acai',
        config: {
          message: '� Açaí selvagem — fonte de vida',
          reward: 12,
          canInteractMultiple: true,
          onInteract: function() {
            updateDialog('Açaí: "Meus frutos alimentam a floresta inteira. Dá pra produzir sem derrubar a mata."');
            gameState.metrics.forestHealth = Math.min(1, gameState.metrics.forestHealth + 0.08);
          }
        }
      },
      // Rios e cursos d'água
      {
        x: 100, y: 350, width: 200, height: 80,
        type: 'river',
        config: {
          message: '🌊 Rio Negro — afluente crucial',
          reward: 10,
          canInteractMultiple: true,
          onInteract: function() {
            gameState.metrics.riverCleanliness = Math.min(1, gameState.metrics.riverCleanliness + 0.05);
          }
        }
      },
      // Focos de incêndio (espalhados pela área das árvores)
      {
        x: 100, y: 110, width: 40, height: 40,
        type: 'pollution_fire',
        config: {
          message: '🔥 Foco de incêndio 1 — pressione E para apagar',
          reward: 20,
          onInteract: function() {
            updateDialog('🔥 Fogo apagado! A floresta respira aliviada.');
            apagarFoco();
          }
        }
      },
      {
        x: 250, y: 90, width: 40, height: 40,
        type: 'pollution_fire',
        config: {
          message: '🔥 Foco de incêndio 2 — pressione E para apagar',
          reward: 20,
          onInteract: function() {
            updateDialog('🔥 Fogo apagado! Árvores antigas estão seguras.');
            apagarFoco();
          }
        }
      },
      {
        x: 420, y: 140, width: 40, height: 40,
        type: 'pollution_fire',
        config: {
          message: '🔥 Foco de incêndio 3 — pressione E para apagar',
          reward: 20,
          onInteract: function() {
            updateDialog('🔥 Fogo apagado! A floresta prospera. Queimadas empobrecem o solo.');
            apagarFoco();
          }
        }
      },
      {
        x: 550, y: 70, width: 40, height: 40,
        type: 'pollution_fire',
        config: {
          message: '🔥 Foco de incêndio 4 — pressione E para apagar',
          reward: 20,
          onInteract: function() {
            updateDialog('🔥 Fogo apagado! Os animais se acalmam.');
            apagarFoco();
          }
        }
      },
      {
        x: 300, y: 160, width: 40, height: 40,
        type: 'pollution_fire',
        config: {
          message: '🔥 Foco de incêndio 5 — pressione E para apagar',
          reward: 20,
          onInteract: function() {
            updateDialog('🔥 Fogo apagado! A biodiversidade retorna.');
            apagarFoco();
          }
        }
      },
      {
        x: 480, y: 180, width: 40, height: 40,
        type: 'pollution_fire',
        config: {
          message: '🔥 Foco de incêndio 6 — pressione E para apagar',
          reward: 20,
          onInteract: function() {
            updateDialog('🔥 Foco controlado! O ecossistema respira.');
            apagarFoco();
          }
        }
      },
      {
        x: 150, y: 140, width: 40, height: 40,
        type: 'pollution_fire',
        config: {
          message: '🔥 Foco de incêndio 7 — pressione E para apagar',
          reward: 20,
          onInteract: function() {
            updateDialog('🔥 Último foco apagado! A floresta está salva!');
            apagarFoco();
          }
        }
      },
      // Animais (pontos narrativos)
      {
        x: 250, y: 150, width: 28, height: 28,
        type: 'animal_harpia',
        config: {
          message: '🦅 Harpia — rainha da floresta',
          reward: 8,
          canInteractMultiple: true,
          onInteract: function() {
            updateDialog('Harpia: "Proteja meu lar! Preciso de árvores altas pra caçar."');
          }
        }
      },
      {
        x: 300, y: 250, width: 28, height: 28,
        type: 'animal_jaguar',
        config: {
          message: '🐆 Onça-pintada — predador supremo',
          reward: 8,
          canInteractMultiple: true,
          onInteract: function() {
            updateDialog('Onça-pintada: "Se eu apareço, a floresta tá saudável."');
          }
        }
      }
    ],
    tutorial: [
      "🌳 Chegamos à Amazônia — o pulmão do planeta.",
  "🔥 Vê aquelas chamas vermelhas? Garimpeiros estão queimando a floresta.",
  "😠 Pecuaristas ilegais expandem pastos e derrubam a floresta.",
      "💨 Cada incêndio libera carbono e destrói habitats de milhões de espécies.",
  "🎯 Não basta apagar um foco. Precisamos resolver o SISTEMA.",
  "⬆️ Ande até um dos focos de incêndio (ícones vermelhos).",
      "🔧 Pressione *U* para abrir o painel de código.",
  "✅ Use um loop para apagar todos os focos: for (let area of floresta) { apagarFoco(area); }",
      "🌿 Vamos salvar a floresta!"
    ],
    missionSteps: [
      {
        id: "scan-forest",
        hint: "Fale com os guardiões locais para entender o problema.",
  successText: "✓ Você coletou dados sobre as áreas em risco. São 7 focos principais."
      },
      {
        id: "open-loop-panel",
        hint: "Abra o painel de código para configurar o loop.",
        successText: "✓ Loops são poderosos: uma ação repetida salva múltiplas áreas.",
        actionOnSuccess: [ { fn: 'apagarFocoAll', args: [] } ]
      },
      {
        id: "run-loop",
        hint: "Execute o loop e observe a floresta se recuperar.",
        successText: "🌿 Cada iteração salvou uma área! Animais retornaram.",
        reward: { xp: 100, narrative: "A Amazônia respira novamente. Jaguares, harpia e cobras voltam." }
      }
    ],
    expectedPatterns: ["for\\s*\\(", "\\bof\\b", "floresta|area", "apagarFoco\\("],
    validatorMode: 'all',
    difficulty: 2,
    storyText: "Garimpeiros e pecuaristas ilegais transformam a floresta em cinzas. Você deve interromper o sistema predatório com elegância: um loop bem escrito salva TUDO."
  });
})();
