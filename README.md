# 🌍 BioCode — Jogo Educativo para COP30

**BioCode** é um jogo educativo interativo que ensina lógica de programação enquanto conscientiza sobre sustentabilidade ambiental, inspirado na COP30 (Conferência das Partes sobre Mudanças Climáticas).

## 📍 Comece Aqui

- 🗺️ **[MAPA_VISUAL.md](./MAPA_VISUAL.md)** — Estrutura do projeto em diagramas
- 📖 **[ESTRUTURA.md](./ESTRUTURA.md)** — Lista detalhada de pastas e arquivos
- 🎤 **[GUIA_APRESENTACAO.md](./GUIA_APRESENTACAO.md)** — Script de apresentação (5 min)
- 🪟 **[README_WINDOWS.md](./README_WINDOWS.md)** — Instruções para Windows

## 🎮 Visão Geral

Você é uma guardiã ambiental em uma missão de 3 atos:

1. **Belém** 🌊 — Limpar o Rio Amazônico poluído por indústrias de pesca predatória
2. **Amazônia** 🌳 — Apagar focos de incêndio causados por grileiros e pecuaristas ilegais
3. **São Paulo** 🏙️ — Reduzir emissões de CO₂ em uma metrópole industrial

Cada nível ensina um conceito de programação:
- **Nível 1**: Condicionais (`if`)
- **Nível 2**: Loops (`for`)
- **Nível 3**: Condições complexas + chamadas de função

## 🚀 Como Jogar

### Controles
- **⬆️ Setas / WASD** — Mover a personagem
- **U** — Abrir painel de código
- **Enter** — Alternar entre níveis (dev)
- **Espaço** — Avançar na narrativa

### Gameplay
1. Leia a narrativa e entenda o problema
2. Explore o mapa para ver o estado do ambiente
3. Abra o painel de código (U) e digite a solução
4. Clique em "Executar" para validar
5. Se correto, o ambiente melhora e você avança
6. Veja seu progresso no HUD (XP, Rio, Floresta, CO₂)

### HUD (Cabeça Acima)
- **⭐ XP** — Pontos de experiência
- **⏱️ Tempo** — Tempo decorrido no nível
- **💧 Rio** — Estado da água (sujo/limpo)
- **🌳 Floresta** — Saúde da floresta (0-100%)
- **CO₂** — Nível de dióxido de carbono
- **📊 Score** — Pontuação do nível

## 💻 Como Executar

### Requisitos
- **Python 3.x** (servidor http incluído nativamente)
- Navegador moderno (Chrome, Firefox, Safari, Edge)

### 🐧 Linux / macOS
```bash
chmod +x ./start.sh
./start.sh
```
O jogo abrirá automaticamente em `http://127.0.0.1:8000`

### 🪟 Windows
#### Opção 1: Double-click (Mais fácil)
```
1. Abra o Explorador de Arquivos
2. Navegue até a pasta do projeto
3. Clique duas vezes em start.bat
4. O navegador abrirá automaticamente
```

#### Opção 2: PowerShell
```powershell
.\start.ps1
```

#### Opção 3: Via npm
```bash
npm install
npm start
```

**Nota:** Se encontrar erro de permissão no PowerShell, use o start.bat em vez disso.

### 📖 Documentação Completa
Para mais detalhes sobre instalação no Windows, veja [README_WINDOWS.md](./README_WINDOWS.md)

## 📖 Narrativa & Vilões

### 🌊 Belém — O Rio Poluído
**Vilão**: Indústrias de pesca predatória e descarte ilegal  
**Solução**: Usar lógica simples para limpar a água

### 🔥 Amazônia — Os Fogos da Ganância
**Vilão**: Grileiros e pecuaristas ilegais queimando floresta  
**Solução**: Usar loops para apagar múltiplos focos de forma eficiente

### 💨 São Paulo — A Metrópole Poluída
**Vilão**: Indústria automóvel e fábricas sem regulação  
**Solução**: Aplicar políticas de energia limpa com condições complexas

## 🎯 Exemplos de Código

### Nível 1: Limpar Rio
```javascript
if (rio === 'sujo') {
  limparRio();
} else {
  console.log('rio limpo');
}
```

### Nível 2: Apagar Focos
```javascript
for (let area of floresta) {
  apagarFoco(area);
}
```

### Nível 3: Aplicar Política
```javascript
if (co2 > 80) {
  aplicarPolitica('energia_limpa');
}
```

## 🛠️ Arquitetura

Para visão completa da estrutura do projeto, veja:
- **[ESTRUTURA.md](./ESTRUTURA.md)** — Mapa de pastas e arquivos
- **[doc/ARQUITETURA_POO.md](./doc/ARQUITETURA_POO.md)** — 🆕 Refatoração com 5 módulos POO

### Arquitetura Modular POO (Novo!)

```
scripts/
├── game-state.js      ✨ Gerencia estado (player, metrics, entities)
├── renderer.js        ✨ Renderização (canvas, effects, HUD)
├── input-handler.js   ✨ Input (teclado, eventos)
├── level-manager.js   ✨ Níveis e validação de código
├── game-engine.js     ✨ Orquestrador (loop principal)
└── level*.js          Configuração dos 3 níveis
```

**Benefícios:**
- ✅ Manutenível: cada classe tem responsabilidade única
- ✅ Reutilizável: componentes independentes
- ✅ Testável: fácil debugar cada módulo
- ✅ Escalável: adicione features sem quebrar código

## 🎨 Recursos Visuais

- **Canvas 2D** — Renderização em tempo real
- **SVG Assets** — Sprites e texturas vetorizadas
- **Ambientes específicos por nível**:
  - Belém: top-down com casas e rio central
  - Amazônia: floresta densa com rio sinuoso
  - São Paulo: metrópole com prédios, estradas e carros
- **Sistema de partículas**: Chuva, folhas, smog ambiental
- **Efeitos visuais**: Animações de sucesso, cura, impacto

## 🎓 Aprendizado

Este jogo ensina:
- ✅ Condicionais (`if/else`)
- ✅ Loops (`for`)
- ✅ Funções e chamadas de função
- ✅ Variáveis e estado
- ✅ Lógica de programação
- ✅ Pensamento computacional
- ✅ Consciência ambiental e COP30

## 🔮 Futuras Melhorias

- [ ] Sistema de abas (tabulação) para diferentes soluções
- [ ] Dificuldade dinâmica (time limits, bonus/malus)
- [ ] Persistência de progresso (localStorage)
- [ ] Missões extras e easter eggs
- [ ] Multiplayer colaborativo
- [ ] Tradução para múltiplos idiomas
- [ ] Compilador/interpretador sandboxed mais seguro

## 📜 Licença

Projeto educativo para fins didáticos. Inspirado na COP30 (2025).

## 👥 Autores

Desenvolvido como projeto educativo sobre lógica de programação e sustentabilidade ambiental.

---

**Instruções**: Pressione U para abrir o painel de código. Resolva o puzzle e veja o mundo melhorar!

