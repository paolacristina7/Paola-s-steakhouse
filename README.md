# 🥩 Paola's Steakhouse

> Uma experiência gastronômica digital moderna, interativa e responsiva para pedidos online, delivery, drive-thru e retirada no local.

![HTML5](https://shields.io)
![CSS3](https://shields.io)
![JavaScript](https://shields.io)

---

## 📖 Sobre o Projeto

O **Paola's Steakhouse** é uma aplicação web front-end desenvolvida do zero (baseada em prototipação própria no Figma) para simular a plataforma completa de pedidos de uma churrascaria premium. O foco do projeto é oferecer uma navegação fluida, design apetitoso e interações reais sem depender de bibliotecas ou frameworks externos.

---

## ✨ Funcionalidades Principais

- **🛵 Modos de Atendimento Dinâmicos:** Alternância interativa entre *Delivery*, *Drive Thru* e *Retirada* direto no cabeçalho e no banner principal.
- **🔥 Ofertas com Contagem Regressiva e Expiração:** Cards promocionais que calculam automaticamente os dias restantes com base na data atual, aplicam o desconto no carrinho e bloqueiam ofertas expiradas.
- **📍 Seleção de Unidade e Tempo de Preparo:** Modal interativo para escolher a loja desejada, exibindo dinamicamente a estimativa de preparo (*"Pronto em X min"*) e opção de agendamento de horário.
- **🛒 Carrinho de Compras em Tempo Real:** Adição e remoção de pratos, cortes exclusivos e bebidas com cálculo automático do valor total, campo para CPF na nota e validação de pedido.
- **🎠 Carrosséis Horizontais Navegáveis:** Listas deslizantes com botões de controle lateral para explorar os itens do pedido, principais pratos e bebidas.
- **⭐ Sistema de Avaliação Interativo:** Avaliação por estrelas com feedback visual e envio de comentários sobre a experiência.
- **🔍 Modais e Notificações (Toasts):** Janelas sobrepostas reutilizáveis para login, busca no cardápio, seleção de itens e avisos flutuantes na tela.
- **📱 Layout 100% Responsivo:** Adaptado para desktops, tablets e smartphones.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico:** Estruturação organizada por seções e acessibilidade.
- **CSS3 Moderno:** Variáveis CSS (`:root`), Flexbox, CSS Grid, animações suaves e Media Queries para responsividade.
- **JavaScript Vanilla (ES6+):** Manipulação do DOM, delegação de eventos, cálculo dinâmico de datas/preços e controle de estado do carrinho.

---

## 📂 Estrutura de Pastas

```text
Paola-s-steakhouse/
├── index.html                  # Estrutura principal da página e modais
├── README.md                   # Documentação do projeto
└── src/
    ├── assets/
    │   ├── fonts/              # Fontes customizadas
    │   └── images/             # Banners, fotos dos cortes, pratos e bebidas
    ├── scripts/
    │   └── scripts.js          # Lógica de interatividade, carrinho, modais e validações
    └── styles/
        ├── global.css          # Reset, variáveis de cores e classes globais
        └── style.css           # Estilização das seções, carrosséis e responsividade
```

---

## 🚀 Como Executar o Projeto

1. **Baixe ou clone este repositório:**
   ```bash
   git clone https://github.com
   ```
2. **Acesse a pasta do projeto:**
   ```bash
   cd Paola-s-steakhouse
   ```
3. **Abra no navegador:**
   - Dê um duplo clique no arquivo `index.html`, **ou**
   - Utilize a extensão **Live Server** no VS Code para rodar localmente.

---

## 🎨 Paleta de Cores

| Cor | Hexadecimal | Uso |
| :--- | :--- | :--- |
| 🔴 Vermelho Escuro | `#9B0303` | Identidade da marca e destaques |
| 🟠 Laranja Destaque | `#F59E0B` | Botões de ação, badges de desconto e ícones |
| 🟡 Amarelo Avaliação | `#FACC15` | Estrelas de avaliação e acentos |
| ⚪ Branco Puro | `#FFFFFF` | Fundo principal e cartões |
| ⚫ Preto / Grafite | `#1F2937` | Tipografia e notificações toast |

---

## 👩‍💻 Autoria

Desenvolvido por **Paola** — Projeto de interface e desenvolvimento front-end.
