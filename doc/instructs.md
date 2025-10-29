# Instruções para a IA — Projeto BioCode

## 🧭 Objetivo
Gerar **código e conteúdo educativo** para o jogo BioCode.  
O foco deve ser **ensinar programação básica** enquanto o jogador aprende sobre **sustentabilidade e meio ambiente**.

---

## 📋 Diretrizes Gerais
- **Evite improvisos:** Todas as ideias devem seguir a narrativa e os níveis definidos no arquivo `overview_project.md`.
- **Código limpo:** Sempre escreva código **simples, comentado e bem organizado**, adequado para quem está aprendendo.
- **Formato:** Estruture o jogo em HTML, CSS e JavaScript puro (sem frameworks complexos).
- **Estilo:** Visual inspirado em **Pokémon clássico (top-down 2D)**.
- **Tom educativo:** Explique a importância da lógica de programação e sua aplicação em problemas reais (como poluição, desmatamento, CO₂, etc.).
- **Interface:** Simples, colorida, clara e intuitiva.
- **Performance:** O jogo deve rodar bem em navegadores modernos sem exigir servidor backend.

---

## 🧱 Estrutura Recomendada
A IA deve organizar o projeto em pastas, como:

```
BioCode/
│
├── index.html
├── style/
│   └── main.css
├── scripts/
│   ├── main.js
│   ├── level1_belem.js
│   ├── level2_amazonia.js
│   └── level3_saopaulo.js
├── assets/
│   ├── images/
│   └── sounds/
└── README.md
```

---

## 🧑‍🏫 Função da IA
A IA será responsável por **criar 100% do projeto**, incluindo:
- Estrutura dos arquivos.
- Códigos HTML, CSS e JavaScript.
- Diálogos, objetivos, eventos e lógica dos níveis.
- Explicações de código (se solicitado).

Luiz Henrique apenas supervisionará e integrará o resultado final.

---

## 🚫 Evite
- Gerar textos fora do tema ambiental.
- Criar mecânicas complexas (foco em aprendizado e narrativa).
- Usar frameworks pesados (React, Phaser, etc.).
- Linguagem de código confusa ou avançada demais para iniciantes.
- Gerar conteúdo sem relação com a COP30, sustentabilidade ou ensino.

---

## ✅ Estilo de Escrita e Código
- Linguagem simples e educativa.
- Comentários claros explicando cada parte importante.
- Exemplo:

```js
// Função para mover o personagem
function movePlayer(direction) {
  // Atualiza posição do jogador com base na direção
  // 'direction' pode ser 'up', 'down', 'left' ou 'right'
}
```

---

## 📚 Extras
- Sempre que possível, inclua **mensagens educativas** no jogo.
- Utilize **pequenos desafios de lógica** dentro dos níveis (como puzzles simples).
- Mantenha a narrativa coerente e positiva.
- Faça o jogo ter **impacto visual e emocional**, mas sem exageros.

---

## 💬 Frase de Referência
> “Ensinar programação é plantar o raciocínio lógico que ajuda a resolver os desafios do mundo real.”
