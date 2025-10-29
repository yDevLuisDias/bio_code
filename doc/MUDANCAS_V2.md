# 🎮 BioCode v2.0 — Changelog & Features

## ✨ Novidades & Melhorias (Versão Polida)

### 1. 📖 Narrativa Expandida & Vilões Diretos

#### Belém 🌊
- **Vilão explícito**: "Indústrias de pesca predatória e descarte ilegal envenenam nossas águas"
- **Narrativa imersiva**: 8 passos tutoriais guiando o jogador
- **Contexto**: Água mais escura conforme se aproxima, focos de poluição visíveis
- **Recompensa**: Rio limpo, água brilha novamente

#### Amazônia 🔥
- **Vilão explícito**: "Grileiros e pecuaristas ilegais queimando floresta"
- **Narrativa detalhada**: Compreensão gradual da escala do problema
- **Conceito**: Loops são necessários porque há MÚLTIPLOS focos
- **Recompensa**: Floresta se recupera, animais retornam

#### São Paulo 🏙️
- **Vilão explícito**: "Indústria automóvel e fábricas sem regulação"
- **Contexto**: Carros, fábricas visíveis no mapa
- **Desafio**: Políticas de energia limpa como solução sistêmica
- **Recompensa**: Cidade se torna verde, poluição desaparece

### 2. 🎨 Feedback Visual Imersivo

#### Animações de Sucesso
- **Rio Limpando**: Partículas de "cura" verde nos focos
- **Fogos Apagando**: Efeitos visuais de sucesso verde em cada foco
- **Política Aplicada**: Disseminação de efeitos verdes

#### HUD Dinâmico
- **Rio**: Muda cor/brilho para "limpo" (verde)
- **Floresta**: Anima para "healthy" (verde) acima de 80%
- **CO₂**: Exibe "danger" (vermelho pulsante) acima de 80 ppm, "safe" (verde) abaixo de 50

#### Transições & Animações CSS
```css
/* Mensagens de sucesso (slideUp) */
.code-feedback.correct { animation: slideUp 0.5s ease-out; }

/* Mensagens erradas (shake) */
.code-feedback.wrong { animation: shake 0.4s ease-in-out; }

/* Brilho ao limpar (glow) */
.metric.clean { animation: glow 0.6s ease-out; }

/* CO₂ em perigo (pulse) */
.metric.danger { animation: pulse 0.8s ease-in-out infinite; }
```

### 3. 📊 Sistema de Score & Tempo

#### Pontuação por Ação
```javascript
limparRio()        → +50 score
apagarFoco(area)   → +25 score (cada)
apagarFocoAll()    → +100 score (bônus)
aplicarPolitica()  → +75 score
```

#### Rastreamento de Progresso
- **⭐ XP**: Acumula ao executar ações
- **⏱️ Tempo**: Contador em tempo real do nível
- **💧 Rio**: Estado (sujo/limpo)
- **🌳 Floresta**: Percentual de saúde
- **CO₂**: Nível em ppm
- **📊 Score**: Pontos acumulados neste nível

#### Tela de Conclusão
- Exibe título e narrativa ao completar nível
- Mostra **XP final**, **Score final**, **Tempo decorrido**
- Botões: "Próximo Nível →" e "Repetir Nível"

### 4. 🎯 Progressão de Campanha

- **Sequência**: Belém → Amazônia → São Paulo
- **Dificuldade crescente**: Padrões esperados escalam
  - Belém: modo 'any' (qualquer um dos padrões)
  - Amazônia: modo 'all' (todos os padrões necessários)
  - São Paulo: modo 'all' (padrões complexos)
- **Sistema de checkpoints**: Último nível visitado persiste na sessão

### 5. 🏆 Recompensas Narrativas

Cada nível inclui `reward` com XP e narrativa:
```javascript
reward: { 
  xp: 50, 
  narrative: "Você salvou o Rio Amazônico. Os peixes retornam. A vida prospera." 
}
```

Exibido na tela de conclusão do nível.

### 6. 🛠️ Sistema de Ações RPG (Aprimorado)

#### Execução de Ações ao Validar
Quando código é validado com sucesso:
1. Valida padrões esperados
2. Executa `runLevelActions()` com índice correto da etapa
3. Chama ações definidas em `level.actionOnSuccess` e `missionSteps[i].actionOnSuccess`
4. Atualiza HUD e métricas
5. Exibe efeitos visuais
6. Avança para próxima etapa

#### Exemplo: Belém (Etapa 2)
```javascript
{
  id: "inspect-water",
  successText: "✓ Você compreende: lógica simples gera impacto real.",
  actionOnSuccess: [ { fn: 'limparRio', args: [] } ]
}
```

Quando validado:
- `limparRio()` é executada
- `riverCleanliness` muda de 0 para 1
- HUD mostra "Rio: limpo" com brilho verde
- Partículas de cura aparecem no mapa
- XP +10, Score +50
- Etapa avança para #3

### 7. 🎓 Aprendizado Progressivo

#### Belém: Condicionais
```javascript
if (rio === 'sujo') {
  limparRio();
} else {
  console.log('rio limpo');
}
```
✅ Ensina: `if/else`, condições simples, chamada de função

#### Amazônia: Loops
```javascript
for (let area of floresta) {
  apagarFoco(area);
}
```
✅ Ensina: `for...of`, iteração, automação, escala

#### São Paulo: Condições Complexas
```javascript
if (co2 > 80) {
  aplicarPolitica('energia_limpa');
}
```
✅ Ensina: Operadores de comparação, políticas, decisões sistêmicas

## 📝 Mudanças Técnicas

### main.js
- ✅ Adicionado `gameState.effects[]` para partículas de efeito
- ✅ Funções `addEffect()`, `updateEffects()`, `drawEffects()`
- ✅ Aprimoradas ações: `limparRio()`, `apagarFoco()`, `apagarFocoAll()`, `aplicarPolitica()`
- ✅ Score e XP adicionados em cada ação
- ✅ `updateMetricsHud()` com classes CSS dinâmicas (clean, danger, safe, healthy)
- ✅ `updateLevelTimer()` para rastrear tempo do nível
- ✅ `showLevelCompleteModal()` e `hideLevelCompleteModal()`
- ✅ `checkLevelCompletion()` verifica quando nível terminou
- ✅ Botões "Próximo Nível" e "Repetir Nível" adicionados

### index.html
- ✅ Novo HUD com 6 métricas (XP, Tempo, Rio, Floresta, CO₂, Score)
- ✅ Modal `#level-complete-modal` com feedback narrativo
- ✅ Botões de navegação

### style/main.css
- ✅ Animações: `slideUp`, `shake`, `glow`, `pulse`
- ✅ Classes dinâmicas: `.clean`, `.healthy`, `.safe`, `.danger`
- ✅ Estilos para modal de conclusão
- ✅ Botões primário/secundário com hover effects

### level1_belem.js, level2_amazonia.js, level3_saopaulo.js
- ✅ Narrativa expandida (8+ linhas de tutorial com emojis)
- ✅ `storyText` explicando o vilão e o contexto
- ✅ `difficulty` field (1, 2, 3)
- ✅ `expectedPatterns` validação por regex
- ✅ `validatorMode` ('any' para fácil, 'all' para difícil)
- ✅ `reward` com XP e narrativa
- ✅ `actionOnSuccess` em nível e em missionSteps

## 🧪 Checklist de Testes

### Nível 1 — Belém
- [ ] Tutorial avança corretamente (8 passos)
- [ ] Abrir painel com U funciona
- [ ] Digitar código com espaços é permitido
- [ ] Validação aceita código contendo "if", "river"/"rio", "limparRio"
- [ ] Ao validar: XP +10, Score +50, Rio muda para "limpo" (verde brilhante)
- [ ] Efeitos de cura aparecem no mapa
- [ ] Modal de conclusão exibe estatísticas
- [ ] Botão "Próximo Nível" avança para Amazônia

### Nível 2 — Amazônia
- [ ] Tutorial enfatiza loops e escala
- [ ] Validação requer TODOS os padrões: "for", "floresta"/"area", "apagarFoco"
- [ ] Ao validar: Forest health sobe, efeitos verdes aparecem
- [ ] Bônus +100 ao completar apagarFocoAll()
- [ ] Modal mostra progresso acumulado
- [ ] Botão "Próximo Nível" avança para São Paulo

### Nível 3 — São Paulo
- [ ] Tutorial menciona vilão (industria, CO₂)
- [ ] Validação requer: "if(...co2", "aplicarPolitica", ">"
- [ ] Ao validar: CO₂ desce para ≤70, efeitos verdes, política aplicada
- [ ] Score +75 e bônus se rápido
- [ ] Modal mostra campanha completa
- [ ] Botão "Repetir Nível" reseta só este nível

### UI/UX
- [ ] HUD métrica muda de cor quando alcança meta
- [ ] Animações CSS são suaves e visíveis
- [ ] Modal de conclusão é centrado e legível
- [ ] Botões respondem ao click e mostram feedback visual
- [ ] Jogo responsivo em diferentes resoluções

### Performance
- [ ] Sem lag ao abrir/fechar painel
- [ ] Efeitos não causam queda de FPS
- [ ] Canvas renderiza fluidamente (60 FPS)

## 🚀 Como Testar Localmente

1. **Instale dependências** (primeira vez):
   ```bash
   npm install
   ```

2. **Inicie servidor**:
   ```bash
   npm start
   # ou
   ./start.sh
   ```

3. **Abra no navegador**:
   ```
   http://127.0.0.1:8080
   ```

4. **Teste cada nível** seguindo o checklist acima

5. **Verifique console** (F12) para logs de ações executadas:
   ```
   ✓ Rio limpo! Água restaurada.
   Executed level action: {fn: 'limparRio', args: []}
   ```

## 📱 Recursos Suportados

✅ **Navegadores**: Chrome, Firefox, Safari, Edge (modernas versões)  
✅ **Plataformas**: Desktop, Tablet (responsivo)  
✅ **Acessibilidade**: Aria labels, teclado navegável  

## 🎨 Design Philosophy

- **Intuitivo**: Narrativa guia ações
- **Satisfatório**: Feedback visual imediato
- **Educativo**: Conceitos progressivos
- **Ambiental**: Mensagem forte sobre COP30 e sustentabilidade
- **Divertido**: Gamificação com score, XP, tempo

---

**Versão**: 2.0 Polida  
**Data**: Outubro 2025  
**Status**: Pronto para jogar! 🎮
