// === CONTROLE DO MODAL E NOTIFICAÇÕES ===
const modalOverlay = document.getElementById('modal-overlay');
const modalFechar = document.getElementById('modal-fechar');
const modalTitulo = document.getElementById('modal-titulo');
const modalDescricao = document.getElementById('modal-descricao');
const modalConteudo = document.getElementById('modal-conteudo');
const toastAviso = document.getElementById('toast-aviso');

function abrirModal(titulo, descricao, htmlInterno) {
    modalTitulo.textContent = titulo;
    modalDescricao.textContent = descricao;
    modalConteudo.innerHTML = htmlInterno;
    modalOverlay.classList.add('aberto');
}

function fecharModal() {
    modalOverlay.classList.remove('aberto');
}

function mostrarToast(mensagem) {
    toastAviso.textContent = mensagem;
    toastAviso.classList.add('visivel');
    setTimeout(() => {
        toastAviso.classList.remove('visivel');
    }, 3500);
}

modalFechar.addEventListener('click', fecharModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) fecharModal();
});

// === 1. ABAS DELIVERY E RETIRAR ===
const abas = document.querySelectorAll('.aba');
const inputEndereco = document.querySelector('.form-endereco input');

abas.forEach((aba) => {
    aba.addEventListener('click', () => {
        abas.forEach(item => item.classList.remove('ativa'));
        aba.classList.add('ativa');

        if (aba.textContent.includes('Retirar')) {
            inputEndereco.placeholder = '📍 Digite seu bairro ou unidade para retirada...';
        } else {
            inputEndereco.placeholder = '📍 Digite seu endereço para entrega...';
        }
    });
});

// === 2. FORMULÁRIO DE ENDEREÇO ===
const formEndereco = document.querySelector('.form-endereco');
if (formEndereco) {
    formEndereco.addEventListener('submit', (evento) => {
        evento.preventDefault();
        const endereco = inputEndereco.value.trim();

        if (!endereco) {
            mostrarToast('⚠️ Digite um endereço ou bairro antes de pesquisar.');
            inputEndereco.focus();
            return;
        }

        const modo = document.querySelector('.aba.ativa').textContent.trim();
        mostrarToast(`✅ ${modo} disponível para: ${endereco}`);
    });
}

// === 3. PESQUISAR PRATOS NO TOPO ===
const btnPesquisaTopo = document.querySelector('.btn-pesquisa');
if (btnPesquisaTopo) {
    btnPesquisaTopo.addEventListener('click', () => {
        abrirModal(
            '🔍 Buscar no Cardápio',
            'Digite o nome do corte ou prato que você procura:',
            `
            <input type="text" id="campo-busca-prato" class="modal-input" placeholder="Ex: Picanha, Filé Mignon, Wagyu...">
            <button type="button" class="modal-btn-confirmar" id="confirmar-busca">Buscar Prato</button>
            `
        );

        const campoBusca = document.getElementById('campo-busca-prato');
        campoBusca.focus();

        document.getElementById('confirmar-busca').addEventListener('click', () => {
            const termo = campoBusca.value.trim();
            if (!termo) return;
            fecharModal();
            mostrarToast(`🥩 Exibindo resultados para "${termo}"`);
        });
    });
}

// === 4. MODAL DE LOGIN ===
const btnLogin = document.querySelector('.btn-login');
if (btnLogin) {
    btnLogin.addEventListener('click', (evento) => {
        evento.preventDefault();
        abrirModal(
            '👤 Entrar na sua conta',
            'Acesse para acompanhar seus pedidos na Paola\'s Steakhouse:',
            `
            <input type="email" id="login-email" class="modal-input" placeholder="Seu e-mail">
            <input type="password" id="login-senha" class="modal-input" placeholder="Sua senha">
            <button type="button" class="modal-btn-confirmar" id="confirmar-login">Entrar</button>
            `
        );

        document.getElementById('confirmar-login').addEventListener('click', () => {
            const email = document.getElementById('login-email').value.trim();
            if (!email) {
                mostrarToast('⚠️ Preencha seu e-mail para continuar.');
                return;
            }
            btnLogin.textContent = `👤 ${email.split('@')[0]}`;
            fecharModal();
            mostrarToast(`🎉 Bem-vindo(a), ${email.split('@')[0]}!`);
        });
    });
}

// === 5. CLIQUE NOS CARDS DE OFERTA ===
const cardsOferta = document.querySelectorAll('.card-oferta');
cardsOferta.forEach((card) => {
    card.addEventListener('click', () => {
        const nomePrato = card.querySelector('h3').textContent;
        const desconto = card.querySelector('.badge-desconto').textContent;

        abrirModal(
            `🥩 ${nomePrato}`,
            `Oferta especial com ${desconto} de desconto por tempo limitado!`,
            `
            <button type="button" class="modal-btn-confirmar" id="add-carrinho">Adicionar ao Pedido</button>
            `
        );

        document.getElementById('add-carrinho').addEventListener('click', () => {
            fecharModal();
            mostrarToast(`🛒 "${nomePrato}" adicionado ao seu pedido!`);
        });
    });
});

// === 6. DETALHES DE RETIRADA ===
const inputUnidade = document.getElementById('input-unidade');
const btnAlterarUnidade = document.getElementById('btn-alterar-unidade');
const btnRetirarAgora = document.getElementById('btn-retirar-agora');
const btnAgendar = document.getElementById('btn-agendar');

if (btnAlterarUnidade) {
    btnAlterarUnidade.addEventListener('click', () => {
        abrirModal(
            '📍 Escolha a Unidade',
            'Selecione onde você deseja retirar seu pedido:',
            `
            <div class="lista-opcoes-modal">
                <button type="button" class="opcao-item-modal" data-unidade="Unidade Jardins - SP">Unidade Jardins — Pronto em 25 min</button>
                <button type="button" class="opcao-item-modal" data-unidade="Unidade Morumbi - SP">Unidade Morumbi — Pronto em 30 min</button>
                <button type="button" class="opcao-item-modal" data-unidade="Unidade Moema - SP">Unidade Moema — Pronto em 20 min</button>
            </div>
            `
        );

        document.querySelectorAll('.opcao-item-modal').forEach((botao) => {
            botao.addEventListener('click', () => {
                inputUnidade.value = botao.dataset.unidade;
                fecharModal();
                mostrarToast(`📍 ${botao.dataset.unidade} selecionada!`);
            });
        });
    });
}

if (btnRetirarAgora) {
    btnRetirarAgora.addEventListener('click', () => {
        if (!inputUnidade.value) {
            mostrarToast('⚠️ Clique em "Alterar Unidade" e escolha uma loja primeiro.');
            return;
        }
        mostrarToast(`✅ Pedido confirmado para Retirar Agora na ${inputUnidade.value}!`);
    });
}

if (btnAgendar) {
    btnAgendar.addEventListener('click', () => {
        abrirModal(
            '🕒 Agendar Horário de Retirada',
            'Escolha o melhor horário para buscar seu pedido:',
            `
            <input type="time" id="horario-retirada" class="modal-input" value="19:30">
            <button type="button" class="modal-btn-confirmar" id="confirmar-horario">Confirmar Agendamento</button>
            `
        );

        document.getElementById('confirmar-horario').addEventListener('click', () => {
            const hora = document.getElementById('horario-retirada').value;
            fecharModal();
            mostrarToast(`🕒 Retirada agendada para as ${hora}!`);
        });
    });
}