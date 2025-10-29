# ⚡ Quick Start — BioCode v2.0

## 🎮 Começar em 3 passos

### 1️⃣ Instalar
```bash
cd /home/lcosta/bio_code
npm install
```

### 2️⃣ Executar
```bash
npm start
```
Navegador abrirá automaticamente em `http://127.0.0.1:8080`

### 3️⃣ Jogar!
- 📖 Leia a narrativa (pressione **espaço** para avançar)
- ⌨️ Pressione **U** para abrir painel de código
- 💻 Digite uma solução (veja dicas no painel)
- ▶️ Clique **Executar**
- ✨ Veja o mundo melhorar!

---

## 🎯 O Que Você Vai Fazer

### Nível 1: Belém 🌊
**Use condicionais para limpar o rio**
```javascript
if (rio === 'sujo') {
  limparRio();
}
```

### Nível 2: Amazônia 🔥
**Use loops para apagar fogos**
```javascript
for (let area of floresta) {
  apagarFoco(area);
}
```

### Nível 3: São Paulo 🏙️
**Use condições para aplicar política**
```javascript
if (co2 > 80) {
  aplicarPolitica('energia_limpa');
}
```

---

## 📊 HUD (Cabeça Acima)

| Ícone | Significado |
|-------|-----------|
| ⭐ XP | Pontos de experiência |
| ⏱️ Tempo | Tempo decorrido no nível |
| 💧 Rio | Estado da água (sujo/limpo) |
| 🌳 Floresta | Saúde da floresta (0-100%) |
| CO₂ | Nível de dióxido de carbono |
| 📊 Score | Pontos deste nível |

---

## 🎮 Controles

| Tecla | Ação |
|-------|------|
| ⬆️ ⬇️ ⬅️ ➡️ | Mover personagem |
| W / A / S / D | Mover personagem (alternativo) |
| **U** | Abrir/fechar painel de código |
| Espaço | Avançar na narrativa |
| Enter | Trocar nível (dev) |

---

## ✅ Validação de Código

### Belém (Modo: ANY)
- Precisa de pelo menos UM destes:
  - `if`
  - `river` ou `rio`
  - `limparRio`

### Amazônia (Modo: ALL)
- Precisa de TODOS:
  - `for` (loop)
  - `floresta` ou `area`
  - `apagarFoco`

### São Paulo (Modo: ALL)
- Precisa de TODOS:
  - `if` com `co2`
  - `aplicarPolitica`
  - `>` (operador de comparação)

---

## 🎊 Recompensas por Ação

| Ação | XP | Score |
|------|----|----|
| limparRio() | +10 | +50 |
| apagarFoco() | +5 | +25 |
| apagarFocoAll() | - | +100 (bônus) |
| aplicarPolitica() | +20 | +75 |

---

## 📱 Requisitos

- Node.js 12+
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Conexão local (sem internet necessária)

---

## 🐛 Se Algo Não Funcionar

### Painel não abre
- Pressione **U** (uppercase)
- Verifique se o canvas está em foco
- Abra DevTools (F12) → Console

### Código não valida
- Leia a dica no painel
- Verifique padrões esperados (ver "Validação" acima)
- Digite espaços/quebras de linha livremente

### Servidor não inicia
```bash
# Verifique se porta 8080 está livre
lsof -i :8080

# Se ocupada, mate o processo
kill -9 <PID>

# Ou use porta diferente
npx live-server --port=3000
```

---

## 📚 Leia Mais

- **README.md** — Documentação completa
- **MUDANCAS_V2.md** — O que mudou na v2.0
- **CONCLUSAO.md** — Guia detalhado de teste
- **RESUMO_EXECUTIVO.md** — Visão geral do projeto

---

## ✨ Dica: Testar Automaticamente

```bash
node test-biocode.js
```

Resultado esperado:
```
✓ Testes Passados:      73/73 (100%)
✓ Taxa de Sucesso:      100%
✨ TODOS OS TESTES PASSARAM! 🎉
```

---

## 🚀 Pronto!

```bash
npm start
```

**Aprenda Programação. Salve o Planeta. 🌍💻🎮**
