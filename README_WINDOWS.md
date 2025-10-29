# 🚀 Como Rodar BioCode no Windows

## Opção 1: Duplo-clique (Mais Fácil) ⭐

### Passo 1: Verificar Python
1. Abra **Prompt de Comando** (procure por "cmd" no Windows)
2. Digite: `python --version`
3. Se aparecer a versão → Python está instalado ✅
4. Se não aparecer ou erro → Instale Python (veja abaixo)

### Passo 2: Executar o Script
1. Navegue até a pasta `bio_code`
2. **Duplo-clique** no arquivo `start.bat`
3. Uma janela preta (Prompt) abrirá
4. Seu navegador abrirá automaticamente em `http://localhost:8000`

### Passo 3: Jogar
- O servidor rodará na porta **8000**
- Deixe a janela preta aberta (é o servidor)
- Para parar: **Ctrl+C** na janela preta

---

## Opção 2: PowerShell (Mais Moderno)

### Passo 1: Abrir PowerShell
1. Na pasta `bio_code`, clique com **botão direito** no espaço vazio
2. Selecione **"Abrir o PowerShell aqui"** (ou "Open PowerShell window here")

### Passo 2: Executar Script
Digite no PowerShell:
```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
.\start.ps1
```

### Passo 3: Jogar
- PowerShell mostrará status colorido
- Navegador abrirá automaticamente
- Para parar: **Ctrl+C** no PowerShell

---

## Opção 3: Prompt de Comando (Manual)

### Passo 1: Abrir Prompt
1. Pressione **Windows + R**
2. Digite `cmd` e pressione **Enter**

### Passo 2: Navegar até pasta
```batch
cd C:\caminho\para\bio_code
```
(Substitua pelo caminho real, ex: `C:\Users\Usuario\Desktop\bio_code`)

### Passo 3: Iniciar Servidor
```batch
python -m http.server 8000
```

### Passo 4: Jogar
1. Abra navegador em: `http://localhost:8000`
2. Para parar: **Ctrl+C** no Prompt

---

## ⚠️ Se Python Não Estiver Instalado

### Instalação Windows:

1. Acesse: https://www.python.org/downloads/
2. Clique em **"Download Python 3.x.x"**
3. Execute o instalador
4. **IMPORTANTE:** Na primeira tela, marque a caixa:
   - ☑️ **"Add Python to PATH"**
5. Clique em **"Install Now"**
6. Aguarde instalação (~2 minutos)
7. Após concluir, feche e execute `start.bat` novamente

### Verificar se funcionou:
```batch
python --version
```

---

## 🎯 Resumo Rápido

| Ação | Comando |
|------|---------|
| **Forma Mais Fácil** | Duplo-clique em `start.bat` |
| **Forma Moderna** | PowerShell: `.\start.ps1` |
| **Forma Manual** | Prompt: `python -m http.server 8000` |
| **Parar Servidor** | Ctrl + C |
| **Acessar Jogo** | http://localhost:8000 |

---

## 🐛 Troubleshooting

### "Python não é reconhecido"
→ Reinstale Python e marque **"Add Python to PATH"**

### "Porta 8000 já está em uso"
→ Abra outra porta: `python -m http.server 8001`
→ Acesse: `http://localhost:8001`

### "Arquivo .bat não abre"
→ Clique com direito → "Executar como Administrador"
→ Ou use PowerShell (`.\start.ps1`)

### "Navegador não abre automaticamente"
→ Abra manualmente: `http://localhost:8000`
→ Deixe o Prompt/PowerShell rodando

---

## ✅ Tudo Funcionando?

Quando ver a mensagem:
```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/)
```

Significa que o servidor está **pronto**! 🎮

---

## 📌 Dica para Apresentação

Se apresentar no Windows de alguém:
1. Leve o arquivo `start.bat` na pasta
2. Duplo-clique 1 vez
3. Servidor sobe em segundos
4. Navegador abre sozinho
5. Pronto para jogar! 🚀

---

*Qualquer dúvida: tente as 3 opções acima. Uma delas funcionará!* ✨
