# 📁 Estrutura do Projeto BioCode

## Visão Geral da Arquitetura

```
biocode/
├── 📄 README.md                    # Guia principal (COMECE AQUI)
├── 📄 README_WINDOWS.md            # Guia específico para Windows
├── 📄 GUIA_APRESENTACAO.md         # Script de apresentação (5 min)
│
├── 🎮 index.html                   # Página principal do jogo
├── 🎮 package.json                 # Dependências do projeto
│
├── 🚀 start.sh                     # Script inicializador (Linux/macOS)
├── 🚀 start.bat                    # Script inicializador (Windows)
├── 🚀 start.ps1                    # Script inicializador (Windows PowerShell)
│
├── 📚 doc/                         # Documentação completa
│   ├── ANALISE_COMPLETA.md         # Análise 7-dimensional do projeto
│   ├── GUIA_APRESENTACAO.md        # [Cópia - principal está na raiz]
│   ├── CHANGELOG_v3.md             # Histórico de mudanças
│   ├── CONCLUSAO.md                # Conclusões do desenvolvimento
│   ├── CONCLUSAO_INTERATIVIDADE.md # Análise de interatividade
│   ├── ENTREGA.md                  # Relatório de entrega
│   ├── ENTREGA_FINAL.md            # Relatório de entrega final
│   ├── EXEMPLOS_DESENVOLVIMENTO.md # Exemplos de código
│   ├── INDICE_DOCUMENTACAO.md      # Índice de documentação
│   ├── O_QUE_FOI_FEITO.md          # Resumo do que foi implementado
│   ├── QUICK_START.md              # Início rápido
│   ├── RESUMO_EXECUTIVO.md         # Resumo executivo
│   ├── RESUMO_INTERATIVIDADE.md    # Resumo de interatividade
│   ├── SISTEMA_INTERATIVIDADE.md   # Sistema de interatividade
│   ├── TOUR_VISUAL.md              # Tour visual do jogo
│   ├── VERSAO_POLIDA_COMPLETA.md   # Documentação polida
│   ├── FINAL.txt                   # Arquivo final
│   ├── ideais.md                   # Notas ideais do projeto
│   ├── instructs.md                # Instruções técnicas
│   └── overview_project.md         # Visão geral do projeto
│
├── 🎨 style/                       # Estilos CSS
│   └── main.css                    # Arquivo principal de estilos
│
├── 🎮 scripts/                     # Código JavaScript do jogo
│   ├── main.js                     # Motor principal do jogo
│   ├── level1_belem.js             # Nível 1 - Belém (IF statements)
│   ├── level2_amazonia.js          # Nível 2 - Amazônia (FOR loops)
│   ├── level3_saopaulo.js          # Nível 3 - São Paulo (Comparações)
│   └── code-panel-enhanced.js      # Painel de código melhorado
│
├── 🖼️ assets/                       # Recursos (imagens, sons)
│   ├── images/                     # Sprites SVG
│   │   ├── player.svg              # Personagem principal
│   │   ├── ground.svg              # Texturas de solo
│   │   ├── water.svg               # Efeitos de água
│   │   ├── special.svg             # Elementos especiais
│   │   ├── building.svg            # Edifícios
│   │   ├── tree.svg                # Árvores
│   │   ├── roof.svg                # Telhados
│   │   ├── asphalt.svg             # Asfalto
│   │   ├── car.svg                 # Carros
│   │   ├── car_blue.svg            # Carro azul
│   │   └── car_green.svg           # Carro verde
│   └── sounds/                     # Efeitos sonoros (opcional)
│
├── 📦 node_modules/                # Dependências instaladas (npm)
├── src/                            # Pasta de desenvolvimento (vazia)
└── test-biocode.js                 # Arquivo de teste

```

## 🎯 Onde Começar

### Para Jogadores
1. **Abra**: `README.md` (guia principal)
2. **Execute**: `./start.sh` (Linux/macOS) ou `start.bat` (Windows)
3. **Jogue**: O navegador abrirá automaticamente

### Para Apresentadores
1. **Leia**: `GUIA_APRESENTACAO.md` (script de 5 minutos)
2. **Teste**: Execute em seu computador usando o script apropriado
3. **Apresente**: Mostre os 3 níveis e explique a progressão

### Para Desenvolvedores
1. **Entenda**: `doc/overview_project.md` (visão geral técnica)
2. **Explore**: `scripts/main.js` (motor do jogo)
3. **Customize**: Modifique `level1_belem.js`, `level2_amazonia.js`, `level3_saopaulo.js`

## 📋 Conteúdo das Pastas

### 🎮 scripts/
Código principal do jogo em JavaScript:
- `main.js` — Motor de renderização, loop de jogo, sistema de HUD
- `level1_belem.js` — Definições de entidades, narrativa, validação do Nível 1
- `level2_amazonia.js` — Definições de entidades, narrativa, validação do Nível 2
- `level3_saopaulo.js` — Definições de entidades, narrativa, validação do Nível 3
- `code-panel-enhanced.js` — Componente de painel de código com autocomplete

### 🎨 style/
Folhas de estilo CSS:
- `main.css` — Estilos globais, layout do HUD, splash screen, responsividade

### 🖼️ assets/
Recursos visuais e multimídia:
- `images/` — Sprites SVG para cada elemento do jogo
- `sounds/` — Efeitos sonoros (estrutura preparada)

### 📚 doc/
Documentação completa do projeto:
- Análises técnicas e pedagógicas
- Relatórios de desenvolvimento
- Exemplos de código
- Histórico de mudanças

## 🚀 Como Usar Este Projeto

### Executar o Jogo
```bash
# Linux/macOS
chmod +x start.sh
./start.sh

# Windows (Command Prompt)
start.bat

# Windows (PowerShell)
.\start.ps1
```

### Modificar Níveis
Abra `scripts/level1_belem.js` (ou nível desejado) e modifique:
- `entities` — Adicione/remova objetos do mapa
- `narrative` — Altere o texto da narrativa
- `expectedPatterns` — Mude os requisitos de código

### Adicionar Novos Assets
1. Crie um arquivo `.svg` em `assets/images/`
2. Registre em `assetMap` em `scripts/main.js`
3. Use em `level*.js` via `type` das entidades

## 📖 Recomendação de Leitura

**Primeira Vez:**
1. `README.md` (2 min)
2. `GUIA_APRESENTACAO.md` (5 min)

**Aprofundamento:**
1. `doc/overview_project.md` (10 min)
2. `doc/ANALISE_COMPLETA.md` (20 min)

**Desenvolvimento:**
1. `scripts/main.js` (entender loop)
2. `scripts/level1_belem.js` (exemplo de nível)
3. `style/main.css` (entender layout)

## ✅ Checklist para Apresentação

- [ ] Executar `./start.sh` ou `start.bat` com sucesso
- [ ] Jogo abre no navegador
- [ ] Nível 1 (Belém) funciona
- [ ] Nível 2 (Amazônia) funciona
- [ ] Nível 3 (São Paulo) funciona
- [ ] Ler `GUIA_APRESENTACAO.md`
- [ ] Praticar script de 5 minutos
- [ ] Testar em computador de apresentação

---

**Desenvolvido como projeto educativo sobre lógica de programação e sustentabilidade ambiental para COP30.**
