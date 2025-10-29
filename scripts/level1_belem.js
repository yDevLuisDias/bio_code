(function () {
  window.levelConfigs = window.levelConfigs || [];

  window.levelConfigs.push({
    id: "level1",
    name: "Belém",
    goal: "Limpar o Rio Amazônico — Vilão: pesca predatória e descarte ilegal",
    codeHint: "if (rio === 'sujo')\n { limparRio(); } else {\nconsole.log('rio limpo');}",
    codeTips: [
      "💡 IF: se (condição) então { ação }",
      "🔍 === compara se valores são iguais",
      "🎯 limparRio() executa a limpeza",
      "✅ Estruture: if (rio === 'sujo') { limparRio(); }",
      "🌊 Teste pensando logicamente"
    ],
    mapPalette: {
      ground: "#246a73",
      water: "#1b8a6b",
      special: "#ffee93"
    },
    ambientType: 'belém',
    specialPositions: [{ x: 120, y: 360 }, { x: 260, y: 340 }],
    entities: [

      {
        x: 50, y: 320, width: 280, height: 100,
        type: 'river',
        config: {
          message: '💧 Rio Amazônico — fonte de vida',
          reward: 10,
          canInteractMultiple: true,
          onInteract: function() {
            console.log('Você toca o rio e percebe sua tristeza.');
            // Aumentar a limpeza do rio ao interagir
            gameState.metrics.riverCleanliness = Math.min(1, gameState.metrics.riverCleanliness + 0.1);
            updateDialog('Rio: "Obrigado pelo cuidado. Sem poluição, a vida volta rápido."');
          }
        }
      },

      {
        x: 150, y: 100, width: 32, height: 28,
        type: 'pescador',
        config: {
          message: '🏠 Comunidade ribeirinha — afetada pela poluição',
          reward: 5,
          onInteract: function() {
            updateDialog('Pescador: "Tá difícil pescar... a água tá tóxica."');
          }
        }
      },
      // Árvore
      {
        x: 400, y: 80, width: 28, height: 40,
        type: 'tree_manga',
        config: {
          message: '🌳 Manga — sombra e alimento',
          reward: 8,
          canInteractMultiple: true,
          onInteract: function() {
            gameState.metrics.forestHealth = Math.min(1, gameState.metrics.forestHealth + 0.05);
            updateDialog('Manga: "Minhas flores atraem polinizadores e minhas frutas alimentam muita gente."');
          }
        }
      },
      // Poluição por lixo plástico
      {
        x: 100, y: 360, width: 40, height: 40,
        type: 'pollution_debris',
        config: {
          message: '♻️ Lixo plástico na água — pressione E para limpar',
          reward: 15,
          onInteract: function() {
            updateDialog('Lixo removido! A água ficou mais clara. Plástico pode levar séculos para se decompor.');
            gameState.metrics.riverCleanliness = Math.min(1, gameState.metrics.riverCleanliness + 0.15);
          }
        }
      },
      // Poluição por derrame de óleo
      {
        x: 260, y: 340, width: 40, height: 40,
        type: 'pollution_oil_spill',
        config: {
          message: '🛢️ Mancha de óleo na água — pressione E para limpar',
          reward: 15,
          onInteract: function() {
            updateDialog('Óleo removido! Os peixes começam a voltar. Mesmo pouco óleo sufoca ovos e filhotes.');
            gameState.metrics.riverCleanliness = Math.min(1, gameState.metrics.riverCleanliness + 0.15);
          }
        }
      },
      // --- Mais árvores para preencher o mapa ---
      {
        x: 60, y: 70, width: 28, height: 40,
        type: 'tree_manga',
        config: {
          message: '🌳 Manga jovem — cresce bem no clima úmido',
          reward: 6,
          canInteractMultiple: true,
          onInteract: function() {
            gameState.metrics.forestHealth = Math.min(1, gameState.metrics.forestHealth + 0.03);
            updateDialog('Manga jovem: "Com o tempo, dou sombra e alimento."');
          }
        }
      },
      {
        x: 120, y: 60, width: 28, height: 40,
        type: 'tree_acai',
        config: {
          message: '🌴 Açaí nativo — sustento da floresta',
          reward: 7,
          canInteractMultiple: true,
          onInteract: function() {
            gameState.metrics.forestHealth = Math.min(1, gameState.metrics.forestHealth + 0.04);
            updateDialog('Açaí: "Energia para o povo, vida para o rio."');
          }
        }
      },
      {
        x: 220, y: 110, width: 28, height: 40,
        type: 'tree_manga',
        config: {
          message: '🌳 Manga — raízes firmes seguram o solo',
          reward: 6,
          canInteractMultiple: true,
          onInteract: function() {
            gameState.metrics.forestHealth = Math.min(1, gameState.metrics.forestHealth + 0.03);
            updateDialog('Manga: "Seguro o solo e nutro pessoas e animais."');
          }
        }
      },
      {
        x: 300, y: 90, width: 28, height: 40,
        type: 'tree_acai',
        config: {
          message: '🌴 Açaí — biodiversidade em cada cacho',
          reward: 7,
          canInteractMultiple: true,
          onInteract: function() {
            gameState.metrics.forestHealth = Math.min(1, gameState.metrics.forestHealth + 0.04);
            updateDialog('Açaí: "Proteger a floresta é proteger nossa comida."');
          }
        }
      },
      {
        x: 480, y: 130, width: 28, height: 40,
        type: 'tree_manga',
        config: {
          message: '🌳 Manga — fruta popular da região',
          reward: 6,
          canInteractMultiple: true,
          onInteract: function() {
            gameState.metrics.forestHealth = Math.min(1, gameState.metrics.forestHealth + 0.03);
            updateDialog('Manga: "Minha fruta é cheia de vitaminas e muito apreciada por aqui."');
          }
        }
      },
      // --- Animais locais (narrativos) ---
      {
        x: 90, y: 200, width: 28, height: 28,
        type: 'animal_harpia',
        config: {
          message: '🦅 Harpia — guardiã dos céus',
          reward: 5,
          canInteractMultiple: true,
          onInteract: function() {
            updateDialog('Harpia: "Cuidar das árvores é cuidar de mim."');
          }
        }
      },
      {
        x: 360, y: 180, width: 28, height: 28,
        type: 'animal_harpia',
        config: {
          message: '🦅 Harpia — equilíbrio da cadeia alimentar',
          reward: 5,
          canInteractMultiple: true,
          onInteract: function() {
            updateDialog('Harpia: "Sem floresta, não há futuro."');
          }
        }
      },
      {
        x: 520, y: 160, width: 28, height: 28,
        type: 'animal_harpia',
        config: {
          message: '🦅 Harpia — símbolo da Amazônia',
          reward: 5,
          canInteractMultiple: true,
          onInteract: function() {
            updateDialog('Harpia: "Proteja meu lar."');
          }
        }
      }
    ],
    tutorial: [
      "🌍 Bem-vindo(a) a Belém — sede da COP30!",
      "Você é uma pessoa guardiã ambiental. O Rio Amazônico está poluído.",
      "💧 Veja aquelas coisas estranhas na água? São focos de poluição.",
      "🏭 Indústrias de pesca predatória e descarte ilegal envenenam nossas águas.",
      "⬆️ Aproxime-se da margem do rio.",
      "🔧 Pressione *U* para abrir o painel de código.",
      "✅ Digite uma solução: if (rio === 'sujo') { limparRio(); }",
      "🎯 Vamos restaurar este rio!"
    ],
    missionSteps: [
      {
        id: "walk-to-river",
        hint: "Chegue perto do rio para analisar a situação.",
        successText: "✓ Você sente o peso da poluição. Hora de agir."
      },
      {
        id: "inspect-water",
        hint: "Abra o painel e leia o código sugerido.",
        successText: "✓ Você compreende: lógica simples gera impacto real.",
        actionOnSuccess: [ { fn: 'limparRio', args: [] } ]
      },
      {
        id: "clean-river",
        hint: "Execute o comando if para limpar a água.",
        successText: "✨ Rio limpo! A água brilha novamente. Belém respira.",
        reward: { xp: 50, narrative: "Você salvou o Rio Amazônico. Os peixes retornam. A vida prospera." }
      }
    ],
    expectedPatterns: ["if\\s*\\(", "rio|river", "===|==", "sujo", "limparRio"],
    validatorMode: 'all',
    difficulty: 1,
    storyText: "A indústria de pesca predatória devastou nossas águas. O descarte ilegal sufoca o rio. Mas você pode reverter isso com código."
  });
})();
