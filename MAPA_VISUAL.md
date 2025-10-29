# 🗺️ Mapa Visual do Projeto BioCode

## Fluxo de Uso

```
👤 Usuário
    ↓
    ├─→ PRIMEIRO ACESSO?
    │    ├─→ Leia: README.md
    │    ├─→ Execute: start.sh ou start.bat
    │    └─→ Jogue!
    │
    └─→ VAI APRESENTAR?
         ├─→ Leia: GUIA_APRESENTACAO.md
         ├─→ Teste: execute o jogo
         ├─→ Estude: ESTRUTURA.md
         └─→ Apresente com confiança!
```

## Arquitetura de Pastas

```
📦 biocode
│
├─ 🎮 JOGO (Raiz - o essencial)
│  ├─ index.html ........................ Página HTML
│  ├─ start.sh .......................... Iniciar (Linux/macOS)
│  ├─ start.bat / start.ps1 ............ Iniciar (Windows)
│  ├─ package.json ..................... Dependências
│  └─ README.md ......................... Guia principal ⭐ COMECE AQUI
│
├─ 📖 GUIAS (Raiz - referência rápida)
│  ├─ README_WINDOWS.md ................ Guia Windows
│  ├─ GUIA_APRESENTACAO.md ............ Script de apresentação 5min ⭐
│  └─ ESTRUTURA.md ..................... Mapa do projeto (VOCÊ ESTÁ AQUI)
│
├─ 🎨 DESIGN (style/)
│  └─ main.css .......................... Todos os estilos
│
├─ 🎮 LÓGICA (scripts/)
│  ├─ main.js ........................... ⭐ CORAÇÃO DO JOGO
│  │   └─ Motor: loop 60fps, HUD, validação, entidades
│  │
│  ├─ level1_belem.js .................. Nível 1 - Belém (IF)
│  ├─ level2_amazonia.js .............. Nível 2 - Amazônia (FOR)
│  ├─ level3_saopaulo.js .............. Nível 3 - São Paulo (>)
│  └─ code-panel-enhanced.js .......... Painel com autocomplete
│
├─ 🖼️ ARTE (assets/images/)
│  ├─ player.svg ....................... Personagem
│  ├─ tree.svg .......................... Árvores
│  ├─ water.svg ......................... Efeitos água
│  ├─ building.svg ..................... Prédios
│  ├─ car.svg / car_*.svg .............. Veículos
│  └─ ... (10 outros assets)
│
└─ 📚 DOCUMENTAÇÃO (doc/)
   ├─ ANALISE_COMPLETA.md ............. Análise 7-dimensional
   ├─ GUIA_APRESENTACAO.md ............ Duplicado (consulte raiz)
   ├─ overview_project.md ............. Visão técnica
   ├─ CHANGELOG_v3.md .................. Histórico
   ├─ CONCLUSAO*.md .................... Relatórios
   ├─ EXEMPLOS_DESENVOLVIMENTO.md .... Snippets de código
   ├─ QUICK_START.md ................... Início rápido
   ├─ RESUMO_*.md ...................... Resumos temáticos
   ├─ SISTEMA_INTERATIVIDADE.md ....... Análise de UX
   ├─ TOUR_VISUAL.md ................... Tour do jogo
   ├─ VERSAO_POLIDA_COMPLETA.md ....... Documentação completa
   ├─ FINAL.txt ........................ Notas finais
   ├─ ideais.md ........................ Ideias futuras
   └─ instructs.md ..................... Instruções técnicas
```

## 🎯 Guia por Perfil

### 👨‍🎓 ALUNO/JOGADOR
```
1. Abra: README.md
   ├─ O que é BioCode?
   ├─ Como jogar?
   └─ Controles e HUD
   
2. Execute: start.sh ou start.bat
   └─ Jogo abre no navegador
   
3. Jogue!
   ├─ Belém (limpar rio com IF)
   ├─ Amazônia (apagar fogo com FOR)
   └─ São Paulo (reduzir CO₂ com comparação)
```

### 👨‍🏫 PROFESSOR/APRESENTADOR
```
1. Leia: GUIA_APRESENTACAO.md (5 minutos)
   ├─ Script de apresentação pronto
   ├─ Talking points educativos
   └─ Respostas para perguntas comuns
   
2. Estude: ESTRUTURA.md
   ├─ Entenda a arquitetura
   └─ Conheça cada arquivo
   
3. Teste: Execute o jogo
   ├─ Valide em seu computador
   └─ Teste cada nível
   
4. Apresente!
   ├─ Mostre os 3 níveis
   ├─ Explique a progressão
   └─ Demonstre a validação de código
```

### 👨‍💻 DESENVOLVEDOR/CONTRIBUIDOR
```
1. Entenda: doc/overview_project.md
   ├─ Arquitetura técnica
   ├─ Stack: Canvas, Vanilla JS, Node
   └─ Padrões de código
   
2. Explore: scripts/main.js
   ├─ Loop principal (60fps)
   ├─ Sistema de validação
   └─ Renderização de entidades
   
3. Customize: scripts/level*.js
   ├─ Adicione entidades
   ├─ Modifique narrativa
   └─ Altere validação
   
4. Teste: Abra navegador
   ├─ Pressione F12 (DevTools)
   ├─ Procure por erros
   └─ Valide lógica
   
5. Commit & Push: doc/ + scripts/
   └─ Não envie: node_modules, .vscode
```

## 📊 Dependências & Estrutura Técnica

```
index.html
    ↓
    ├─→ style/main.css
    │   └─ Layout, cores, responsividade
    │
    └─→ scripts/main.js
        ├─ Canvas setup
        ├─ Game loop (60fps)
        ├─ Renderização
        ├─ HUD updates
        └─ Event listeners
             ↓
             ├─→ level1_belem.js
             ├─→ level2_amazonia.js
             ├─→ level3_saopaulo.js
             └─→ code-panel-enhanced.js
                  ↓
                  └─→ assets/images/ (SVGs)
```

## ✅ Checklist de Limpeza

- ✅ Todos os .md (exceto README, README_WINDOWS, GUIA_APRESENTACAO) → doc/
- ✅ Scripts de inicialização → raiz
- ✅ Estrutura visual do projeto → ESTRUTURA.md (raiz)
- ✅ .gitignore adicionado
- ✅ Documentação organizada

## 🎯 Próximas Ações

**Para Apresentação:**
- [ ] Abrir navegador
- [ ] Executar start.sh (ou start.bat no Windows)
- [ ] Testar os 3 níveis
- [ ] Praticar script GUIA_APRESENTACAO.md

**Para Desenvolvimento:**
- [ ] Fork/clone o repositório
- [ ] Instalar: `npm install`
- [ ] Modificar: `scripts/level*.js`
- [ ] Testar: Abrir em navegador
- [ ] Enviar: Pull request

**Para Aprendizado Posterior:**
- [ ] Leia: doc/overview_project.md
- [ ] Estudar: scripts/main.js (validação)
- [ ] Explorar: Como adicionar novo asset?

---

**Projeto educativo sobre programação e sustentabilidade. Inspirado em COP30.**
