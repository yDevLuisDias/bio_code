# Projeto: BioCode

## 📘 Visão Geral
O **BioCode** é um jogo educativo desenvolvido em tecnologias web (HTML, CSS e JavaScript) que tem como principal objetivo **ensinar programação básica** de forma interativa e **conscientizar sobre os desafios ambientais discutidos na COP30**, sediada em Belém, Brasil, em 2025.

O projeto será apresentado em um evento universitário com duração de **dois dias**, onde os participantes poderão **aprender conceitos de lógica de programação** e **entender como a tecnologia pode ser usada para enfrentar problemas ambientais globais**.

---

## 🎯 Objetivos
- Ensinar os fundamentos da programação (lógica, variáveis, estruturas básicas).
- Mostrar como o pensamento computacional pode ajudar na solução de problemas reais.
- Conscientizar sobre temas ambientais ligados à COP30, como:
  - Preservação da Amazônia;
  - Redução da emissão de CO₂;
  - Sustentabilidade e inovação tecnológica.

---

## 🕹️ Estrutura do Jogo
O jogo seguirá o estilo **top-down 2D (semelhante a Pokémon Red da geração clássica)**, dividido em **três níveis temáticos**:

### 🏙️ Nível 1 — Belém
- Local: Sede da COP30.
- Função: Introdução às mecânicas básicas do jogo.
- Objetivo: Apresentar a proposta do projeto e ensinar comandos simples (movimentação, interação, lógica básica).

### 🌳 Nível 2 — Amazônia
- Local: A maior bacia natural da Terra.
- Função: Ensinar conceitos intermediários de programação.
- Objetivo: Mostrar como a lógica pode ajudar na **preservação ambiental**, simulando situações como combate a queimadas ou reflorestamento digital.
- Tema central: **Preservação e biodiversidade.**

### 🏭 Nível 3 — São Paulo
- Local: Estado mais industrializado e poluente do Brasil.
- Função: Desafios finais e aplicação dos conceitos aprendidos.
- Objetivo: Ensinar o jogador a aplicar lógica para **reduzir emissões de CO₂**, criar soluções tecnológicas e entender o impacto humano.
- Tema central: **Equilíbrio entre progresso e sustentabilidade.**

---

## 🧩 Características Técnicas
- **Tecnologias:** HTML5, CSS3, JavaScript (puro ou com pequenas bibliotecas).
- **Estilo:** Visual 2D simples, intuitivo e leve.
- **Interface:** Deve funcionar em qualquer navegador moderno.
- **Prazo:** 10 dias para entrega.
- **Requisitos:** Código limpo, bem comentado e fácil de entender (voltado para iniciantes).

---

## 👥 Público-Alvo
Estudantes universitários e iniciantes em programação que participarão do evento.  
A proposta é **ensinar e inspirar**, não apenas entreter.

---

## 💡 Mensagem Central
> A tecnologia é uma ferramenta poderosa para transformar o mundo — e a programação é o primeiro passo para entender como usá-la de forma consciente.

## 🎨 Design Visual e Estrutura do Jogo — BioCode

O **BioCode** deve adotar um visual educativo e acolhedor, inspirado nos jogos *top-down clássicos* como **Pokémon Red**, mas com um toque moderno e temático voltado à sustentabilidade e à COP30.

---

### 🧭 **Visão Geral**
O jogo será dividido em **3 regiões principais**, cada uma representando um nível com temática e desafios próprios.  
O estilo **top-down 2D** é mantido em todos, com transições suaves e personagens carismáticos para manter o jogador imerso.

---

### 🏙️ **Nível 1 — Belém**
**Tema:** Introdução à lógica de programação e sustentabilidade.  
**Estilo visual:**  
- Cores quentes e tropicais, tons de **verde e azul claro**.  
- Casinhas simples, ruas molhadas de chuva, vegetação densa.  
- Sons ambiente de chuva leve e pássaros.  
- Personagens amigáveis e animados com falas curtas e educativas.

**Elementos de HUD:**
- Caixa de texto com comandos didáticos (`if rio == sujo` etc).  
- Barra de progresso simples mostrando *“aprendendo lógica”*.  
- NPCs que explicam o raciocínio por trás dos códigos.

**Objetivo visual:**  
Transmitir leveza e curiosidade — o jogador se sente motivado a aprender.

---

### 🌳 **Nível 2 — Amazônia**
**Tema:** Preservação, biodiversidade e combate às queimadas.  
**Estilo visual:**  
- Paleta de **verdes intensos**, **marrons terrosos** e **azuis vivos**.  
- Mapas com árvores, rios e áreas queimadas a serem restauradas.  
- Efeitos de partículas (fumaça leve, folhas caindo).  
- Animais da floresta aparecem conforme o jogador progride.  

**Elementos de HUD:**
- Indicador de “Saúde da Floresta”.  
- Painel com estatísticas: “Árvores salvas”, “Queimadas ativas”.  
- Códigos simples em loops visuais (`for cada arvore → regar()`).

**Objetivo visual:**  
Mostrar o impacto direto da programação nas ações sustentáveis.  
Cada linha de código executada muda o mapa visivelmente.

---

### 🏭 **Nível 3 — São Paulo**
**Tema:** Poluição urbana e energia renovável.  
**Estilo visual:**  
- Cenário urbano: prédios, fumaça, painéis solares, trânsito.  
- Cores frias e contrastes fortes: **cinza, azul e verde neon**.  
- Sons de cidade, buzinas, fábricas, e transição para sons limpos quando a poluição diminui.  

**Elementos de HUD:**
- Medidor de CO₂ em tempo real.  
- Indicador de energia (fóssil vs renovável).  
- Console simulado para “programar políticas públicas”.  

**Objetivo visual:**  
Gerar a sensação de controle e responsabilidade — o jogador percebe que decisões de código têm consequências sociais e ambientais diretas.

---

### 🌎 **Mapa e Progressão Visual**
| Região   | Ambiente | Paleta Principal | Objetivo Visual |
|-----------|-----------|------------------|-----------------|
| Belém     | Urbano tropical | Verde-água, azul claro, amarelo | Leveza e curiosidade |
| Amazônia  | Floresta densa | Verde-escuro, marrom, azul | Natureza viva e regeneração |
| São Paulo | Cidade industrial | Cinza, verde-neon, azul | Impacto tecnológico e responsabilidade |

---

### 🎮 **Interface e Estilo Gráfico**
- **Resolução base:** 32x32px sprites (retro moderno).  
- **Movimentação:** 8 direções com física simples (padrão top-down).  
- **Diálogos:** Caixa flutuante com bordas arredondadas e fundo translúcido.  
- **HUD:** Minimalista e didático — mostra progresso, energia e ações.  
- **Feedback visual:** Ações de código alteram o mundo instantaneamente.  

**Exemplo:**
> Ao digitar `instalarFiltro()`, o rio muda de cor e limpa as margens — reforçando o aprendizado com recompensa visual.

---

### 🧑‍💻 **Personagem Principal**
- Nome: **Lia** (abreviação de *Lógica Interativa Ambiental*).  
- Papel: Assistente IA do jogador, guia e narradora.  
- Visual: Jovem programadora com mochila digital e hologramas de código.  
- Função: Explica conceitos de lógica e motiva o jogador com frases inspiradoras.

---

### 🔊 **Trilha Sonora**
- **Belém:** Suave e tropical com tambores e sons de chuva.  
- **Amazônia:** Sons naturais — pássaros, água corrente, ambiente sereno.  
- **São Paulo:** Mistura de batidas eletrônicas com sons urbanos, mudando conforme o nível de poluição.  

---

### ✨ **Resumo de Estilo e Diretrizes**
| Elemento | Diretriz |
|-----------|-----------|
| Estilo visual | 2D Top-Down estilo retrô moderno |
| Linguagem de código | JavaScript (básico, legível e educativo) |
| Público-alvo | Estudantes e curiosos em programação |
| Foco | Lógica, ecologia e aprendizado interativo |
| Tempo total | 2 dias de aprendizado guiado (evento) |

---

> 🎯 **Objetivo final:**  
Ensinar lógica de programação enquanto inspira atitudes sustentáveis.  
Cada comando é uma ação pelo planeta — **o jogador aprende a pensar como programador e cidadão consciente.**
