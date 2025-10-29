(function () {
  window.levelConfigs = window.levelConfigs || [];

  window.levelConfigs.push({
    id: "level3",
    name: "São Paulo",
    goal: "Reduzir CO₂ — Vilões: indústria automotiva e fábricas sem regulação",
    codeHint: "if (co2 > limite) \n{ aplicarPolitica('energia_limpa'); }",
    codeTips: [
      "💡 IF com comparação: se CO₂ > limite, agir!",
      "📊 > = maior que; < = menor que",
      "⚡ Operadores: >, <, ===, !==",
      "🎯 aplicarPolitica() muda métricas",
      "🏙️ Estruture: if (condição) { ação; }"
    ],
    theme: "Equilíbrio entre progresso e sustentabilidade",
    mapPalette: {
      ground: "#2e2e2e",
      water: "#1c3c5b",
      special: "#39ff14"
    },
    ambientType: 'saopaulo',
    specialPositions: [ {x:180,y:120}, {x:320,y:140}, {x:460,y:120} ],
    entities: [
      // Fábricas (pontos principais de poluição)
      {
        x: 180, y: 120, width: 32, height: 45,
        type: 'engineer',
        config: {
          message: '🏭 Fábrica de aço — maior emissora de CO₂',
          reward: 25,
          canInteractMultiple: true,
          onInteract: function() {
            updateDialog('Engenheiro: "Podemos usar energia limpa se tivermos apoio político. Energia limpa corta CO₂ na fonte."');
            gameState.metrics.co2Level = Math.max(0, gameState.metrics.co2Level - 15);
          }
        }
      },
      {
        x: 320, y: 140, width: 32, height: 45,
        type: 'worker',
        config: {
          message: '🏭 Refinaria de petróleo — emissões tóxicas',
          reward: 25,
          canInteractMultiple: true,
          onInteract: function() {
            updateDialog('Operário: "Queremos ar limpo pros nossos filhos. Filtro e controle reduzem a fumaça."');
            gameState.metrics.co2Level = Math.max(0, gameState.metrics.co2Level - 15);
          }
        }
      },
      {
        x: 460, y: 120, width: 32, height: 45,
        type: 'manager',
        config: {
          message: '🏭 Cimento e concreto — emissões intensas',
          reward: 25,
          canInteractMultiple: true,
          onInteract: function() {
            updateDialog('Gerente: "Investir em verde é investir no futuro. Eficiência economiza energia e dinheiro."');
            gameState.metrics.co2Level = Math.max(0, gameState.metrics.co2Level - 15);
          }
        }
      },
      // Ruas e zonas verdes
      {
        x: 100, y: 350, width: 400, height: 100,
        type: 'road',
        config: {
          message: '🛣️ Avenida Paulista — congestionada',
          reward: 5,
          canInteractMultiple: true,
          onInteract: function() {
            updateDialog('Motorista: "A cidade precisa de ônibus e metrô decentes!"');
          }
        }
      },
      // Parques e áreas verdes
      {
        x: 50, y: 100, width: 60, height: 60,
        type: 'park',
        config: {
          message: '🌳 Parque Ibirapuera — pulmão da cidade',
          reward: 15,
          canInteractMultiple: true,
          onInteract: function() {
            gameState.metrics.forestHealth = Math.min(1, gameState.metrics.forestHealth + 0.1);
            updateDialog('Esta árvore captura 50 kg de CO₂ por ano.');
          }
        }
      },
      {
        x: 530, y: 100, width: 60, height: 60,
        type: 'park',
        config: {
          message: '🌿 Mata Atlântica remanescente — santuário',
          reward: 15,
          canInteractMultiple: true,
          onInteract: function() {
            updateDialog('Mata Atlântica: "Ainda há esperança. Proteja-me e eu prospero."');
            gameState.metrics.forestHealth = Math.min(1, gameState.metrics.forestHealth + 0.1);
            gameState.metrics.co2Level = Math.max(0, gameState.metrics.co2Level - 5);
          }
        }
      },
      // Estações de energia renovável
      {
        x: 280, y: 320, width: 50, height: 50,
        type: 'renewable',
        config: {
          message: '☀️ Painéis solares — energia limpa',
          reward: 20,
          canInteractMultiple: true,
          onInteract: function() {
            aplicarPolitica('energia_limpa');
          }
        }
      },
      // Pontos de poluição do ar (fumaça próxima à zona dos carros)
      {
        x: 220, y: 360, width: 28, height: 28,
        type: 'pollution_smoke',
        config: {
          message: '💨 Nuvem de poluição — pressione E para dispersar',
          reward: 10,
          onInteract: function() {
            updateDialog('💨 Poluição dispersa! O ar ficou mais limpo. Menos carros = menos fumaça.');
            gameState.metrics.co2Level = Math.max(0, gameState.metrics.co2Level - 10);
            createInteractionEffect(gameState.interaction.nearestEntity.x + 15, gameState.interaction.nearestEntity.y + 15, 'heal');
          }
        }
      },
      {
        x: 420, y: 370, width: 28, height: 28,
        type: 'pollution_smoke',
        config: {
          message: '💨 Smog industrial — pressione E para limpar',
          reward: 10,
          onInteract: function() {
            updateDialog('💨 Smog eliminado! Respiramos melhor agora. Transporte coletivo ajuda nisso.');
            gameState.metrics.co2Level = Math.max(0, gameState.metrics.co2Level - 10);
            createInteractionEffect(gameState.interaction.nearestEntity.x + 15, gameState.interaction.nearestEntity.y + 15, 'heal');
          }
        }
      }
    ],
    tutorial: [
      "🏙️ Desafio final! Chegamos a São Paulo, metrópole industrial.",
      "🚗 Milhões de carros congestionando as ruas. Cada um emitindo CO₂.",
      "🏭 Fábricas sem regulação ambiental poluem o ar sem cessar.",
      "😷 As crianças respiram ar tóxico. A população sofre de asma e doenças.",
  "📊 Os sensores mostram: CO₂ está acima do limite seguro.",
  "⬆️ Aproxime-se de uma fábrica para ver a realidade.",
      "🔧 Pressione *U* para abrir o painel de código.",
      "✅ Crie uma solução: if (co2 > limite) { aplicarPolitica('energia_limpa'); }",
      "⚡ Uma política bem executada muda TUDO. Vamos descarbonizar!"
    ],
    missionSteps: [
      {
        id: "read-sensors",
        hint: "Verifique o painel de CO₂ para conhecer a situação atual.",
        successText: "✓ Você entendeu quando o CO₂ passa do limite seguro."
      },
      {
        id: "plan-policy",
        hint: "Abra o painel de código e selecione as funções disponíveis.",
        successText: "✓ Políticas de energia limpa prontas para uso.",
        actionOnSuccess: [ { fn: 'aplicarPolitica', args: ['energia_limpa'] } ]
      },
      {
        id: "apply-policy",
        hint: "Execute a condição para ativar a política quando necessário.",
        successText: "🌱 Poluição em queda! São Paulo respira. A cidade ficou limpa e eficiente.",
        reward: { xp: 150, narrative: "Você transformou uma metrópole cinzenta em um hub de inovação verde. O futuro é sustentável." }
      }
    ],
    expectedPatterns: ["if\\s*\\(", "co2", "\\>\\s*\\d+|limite", "aplicarPolitica\\("],
    validatorMode: 'all',
    difficulty: 3,
    storyText: "Indústria e transporte descontrolado sufocam São Paulo. Mas você pode reimaginar a cidade: energia limpa, transportes sustentáveis, ar puro. Uma condição bem escrita salva milhões de vidas."
  });
})();
