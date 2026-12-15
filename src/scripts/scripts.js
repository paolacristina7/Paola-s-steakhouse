const modalOverlay = document.getElementById('modal-overlay');
const modalTitulo = document.getElementById('modal-titulo');
const modalDescricao = document.getElementById('modal-descricao');
const modalConteudo = document.getElementById('modal-conteudo');
const toastAviso = document.getElementById('toast-aviso');

function abrirModal(titulo, desc, html) {
    if (!modalOverlay) return;
    modalTitulo.textContent = titulo;
    modalDescricao.textContent = desc;
    modalConteudo.innerHTML = html;
    modalOverlay.classList.add('aberto');
}

function fecharModal() {
    if (modalOverlay) modalOverlay.classList.remove('aberto');
}

function mostrarToast(msg) {
    if (!toastAviso) return;
    toastAviso.textContent = msg;
    toastAviso.classList.add('visivel');
    setTimeout(function () {
        toastAviso.classList.remove('visivel');
    }, 3000);
}

let carrinho = [];

function atualizarCarrinho() {
    const lista = document.getElementById('lista-itens-pedido');
    const totalEl = document.getElementById('valor-total');
    if (!lista || !totalEl) return;

    lista.innerHTML = '';
    let soma = 0;

    carrinho.forEach(function (item, idx) {
        soma += item.preco;
        const div = document.createElement('div');
        div.className = 'item-no-carrinho';
        div.innerHTML =
            '<h4>' + item.nome + '</h4>' +
            '<span>R$ ' + item.preco.toFixed(2).replace('.', ',') + '</span>' +
            '<button type="button" class="btn-remover-item" data-index="' + idx + '">Remover</button>';
        lista.appendChild(div);
    });

    const add = document.createElement('div');
    add.className = 'card-adicionar-item';
    add.id = 'btn-adicionar-itens';
    add.innerHTML = '<span>Adicionar Itens</span>';
    lista.appendChild(add);

    totalEl.textContent = 'R$ ' + soma.toFixed(2).replace('.', ',');
}

document.addEventListener('click', function (e) {
    const el = e.target;

    if (el.id === 'modal-fechar' || el === modalOverlay) {
        fecharModal();
        return;
    }

    // 1. Botões do topo (Delivery, Drive Thru, Retirada)
    const btnTopo = el.closest('.entrega-info button');
    if (btnTopo) {
        document.querySelectorAll('.entrega-info button').forEach(function (b) { b.classList.remove('ativo'); });
        btnTopo.classList.add('ativo');
        mostrarToast('✅ Modo: ' + btnTopo.textContent.trim());
        return;
    }

    // 2. Lupa de pesquisa no topo
    if (el.closest('.btn-pesquisa')) {
        abrirModal('🔍 Buscar no Cardápio', 'Digite o prato desejado:', '<input type="text" id="campo-busca" class="modal-input" placeholder="Ex: Picanha, Costelinha..."><button type="button" class="modal-btn-confirmar" id="ok-busca">Buscar</button>');
        return;
    }
    if (el.id === 'ok-busca') {
        const termo = document.getElementById('campo-busca').value.trim();
        if (termo) {
            fecharModal();
            mostrarToast('🥩 Buscando "' + termo + '"...');
            const sec = document.querySelector('.principais-pedidos');
            if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        }
        return;
    }

    // 3. Login
    if (el.closest('.btn-login')) {
        e.preventDefault();
        abrirModal('👤 Login', 'Digite seu e-mail:', '<input type="email" id="login-email" class="modal-input" placeholder="Seu e-mail"><button type="button" class="modal-btn-confirmar" id="ok-login">Entrar</button>');
        return;
    }
    if (el.id === 'ok-login') {
        const email = document.getElementById('login-email').value.trim();
        if (email) {
            document.querySelector('.btn-login').textContent = '👤 ' + email.split('@')[0];
            fecharModal();
            mostrarToast('🎉 Bem-vindo(a)!');
        }
        return;
    }

    // 4. Alterar Unidade + Mostrar "Pronto em..."
    if (el.closest('#btn-alterar-unidade')) {
        const htmlUnidades =
            '<div class="lista-opcoes-modal">' +
            '<button type="button" class="opcao-item-modal" data-unidade="Unidade Jardins - SP" data-tempo="25 min">Unidade Jardins — Pronto em 25 min</button>' +
            '<button type="button" class="opcao-item-modal" data-unidade="Unidade Morumbi - SP" data-tempo="30 min">Unidade Morumbi — Pronto em 30 min</button>' +
            '<button type="button" class="opcao-item-modal" data-unidade="Unidade Moema - SP" data-tempo="20 min">Unidade Moema — Pronto em 20 min</button>' +
            '</div>';
        abrirModal('📍 Escolha a Unidade', 'Selecione onde retirar seu pedido:', htmlUnidades);
        return;
    }
    const optUnid = el.closest('.opcao-item-modal[data-unidade]');
    if (optUnid) {
        const inputUnid = document.getElementById('input-unidade');
        const statusPronto = document.getElementById('status-pronto');
        const textoPronto = document.getElementById('texto-pronto');
        if (inputUnid) inputUnid.value = optUnid.dataset.unidade;
        if (textoPronto) textoPronto.textContent = '🕒 Pronto em ' + optUnid.dataset.tempo;
        if (statusPronto) statusPronto.style.display = 'block';
        fecharModal();
        mostrarToast('📍 ' + optUnid.dataset.unidade + ' selecionada!');
        return;
    }

    // 5. Agendar Horário
    if (el.closest('#btn-agendar')) {
        abrirModal('🕒 Agendar Horário', 'Escolha o horário:', '<input type="time" id="hora-ret" class="modal-input" value="19:30"><button type="button" class="modal-btn-confirmar" id="ok-hora">Confirmar</button>');
        return;
    }
    if (el.id === 'ok-hora') {
        const h = document.getElementById('hora-ret').value;
        fecharModal();
        mostrarToast('🕒 Agendado para ' + h + '!');
        return;
    }

    // 6. Adicionar Itens, Pratos, Bebidas e Exclusivos
    if (el.closest('#btn-adicionar-itens') || el.closest('.card-adicionar-item')) {
        const htmlPratos =
            '<div class="lista-opcoes-modal">' +
            '<button type="button" class="opcao-item-modal" data-nome="Prato Costelinha BBQ" data-preco="35.00">Prato Costelinha BBQ — R$ 35,00</button>' +
            '<button type="button" class="opcao-item-modal" data-nome="Strogonoff de Picanha" data-preco="36.99">Strogonoff de Picanha — R$ 36,99</button>' +
            '<button type="button" class="opcao-item-modal" data-nome="Tábua de Carnes escolha" data-preco="50.00">Tábua de Carnes escolha — R$ 50,00</button>' +
            '<button type="button" class="opcao-item-modal" data-nome="Carangueijo grelhado" data-preco="68.90">Carangueijo grelhado — R$ 68,90</button>' +
            '</div>';
        abrirModal('🥩 Adicionar ao Pedido', 'Clique em um prato:', htmlPratos);
        return;
    }
    const optPrato = el.closest('.opcao-item-modal[data-nome]');
    if (optPrato) {
        carrinho.push({ nome: optPrato.dataset.nome, preco: parseFloat(optPrato.dataset.preco) });
        atualizarCarrinho();
        fecharModal();
        mostrarToast('🛒 ' + optPrato.dataset.nome + ' adicionado!');
        return;
    }
    if (el.classList.contains('btn-pedir-prato')) {
        const card = el.closest('.card-prato');
        carrinho.push({ nome: card.dataset.nome, preco: parseFloat(card.dataset.preco) });
        atualizarCarrinho();
        mostrarToast('🛒 ' + card.dataset.nome + ' adicionado!');
        return;
    }
    const btnNovidade = el.closest('.btn-novidade');
    if (btnNovidade) {
        const nome = btnNovidade.dataset.nome || 'Prato Exclusivo';
        const preco = parseFloat(btnNovidade.dataset.preco) || 64.90;
        carrinho.push({ nome: '🔥 ' + nome, preco: preco });
        atualizarCarrinho();
        mostrarToast('⭐ ' + nome + ' adicionado!');
        return;
    }
    const bebida = el.closest('.item-bebida');
    if (bebida) {
        carrinho.push({ nome: bebida.dataset.nome, preco: parseFloat(bebida.dataset.preco) });
        atualizarCarrinho();
        mostrarToast('🥤 ' + bebida.dataset.nome + ' adicionada!');
        return;
    }
    if (el.classList.contains('btn-remover-item')) {
        carrinho.splice(Number(el.dataset.index), 1);
        atualizarCarrinho();
        mostrarToast('🗑️ Item removido.');
        return;
    }

    // 7. Setas dos carrosséis
    const seta = el.closest('.seta-carrossel');
    if (seta) {
        const box = seta.closest('.carrossel-wrapper') || seta.closest('section');
        const lista = box ? box.querySelector('.grid-principais, .lista-itens-pedido, .grid-bebidas') : null;
        if (lista) {
            const esq = seta.classList.contains('btn-scroll-esq') || seta.id.includes('esq') || seta.textContent.includes('❮');
            lista.scrollBy({ left: esq ? -260 : 260, behavior: 'smooth' });
        }
        return;
    }

    // 8. Confirmar Pedido Final
    if (el.closest('#btn-finalizar-pedido')) {
        const nome = document.getElementById('nome-retirada').value.trim();
        if (!carrinho.length) return mostrarToast('⚠️ Adicione um item primeiro.');
        if (!nome) return mostrarToast('⚠️ Digite seu nome para retirada.');
        mostrarToast('🎉 Pedido de ' + nome + ' confirmado!');
        carrinho.length = 0;
        atualizarCarrinho();
        return;
    }

    // 9. Estrelas de Avaliação
    const estrela = el.closest('.estrela, .estrela-btn');
    if (estrela) {
        const nota = Number(estrela.dataset.nota);
        document.querySelectorAll('.estrela, .estrela-btn').forEach(function (st) {
            st.style.color = Number(st.dataset.nota) <= nota ? '#FACC15' : 'rgba(255, 255, 255, 0.25)';
        });
        const formBox = document.getElementById('form-avaliacao-box');
        if (formBox) formBox.classList.add('visivel');
        const textoNota = document.getElementById('texto-nota') || document.getElementById('feedback-nota');
        if (textoNota) textoNota.textContent = 'Você selecionou ' + nota + ' estrela(s)! ⭐';
        return;
    }
 // 10. Enviar Avaliação
    if (el.closest('#btn-enviar-avaliacao')) {
        const campo = document.getElementById('comentario-avaliacao');
        const textoNota = document.getElementById('texto-nota') || document.getElementById('feedback-nota');
        const formBox = document.getElementById('form-avaliacao-box');

        if (textoNota) textoNota.textContent = '⭐ Avaliação enviada! Muito obrigado.';
        if (formBox) formBox.classList.remove('visivel');
        if (campo) campo.value = '';
        mostrarToast('⭐ Avaliação enviada com sucesso!');
        return;
    }
});
// === 1. ABAS DELIVERY E RETIRAR NO BANNER PRINCIPAL ===
document.addEventListener('click', function (e) {
    const aba = e.target.closest('.aba');
    if (!aba) return;

    document.querySelectorAll('.aba').forEach(function (item) {
        item.classList.remove('ativa');
    });
    aba.classList.add('ativa');

    const inputEnd = document.querySelector('.form-endereco input');
    if (inputEnd) {
        inputEnd.placeholder = aba.textContent.includes('Retirar')
            ? '📍 Digite seu bairro ou unidade para retirada...'
            : '📍 Digite seu endereço para entrega...';
    }
});

// === 2. OS 4 PRATOS DO TOPO (COM DESCONTO E VALIDADE) NO CARRINHO ===
function verificarValidadeOfertas() {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    document.querySelectorAll('.card-oferta').forEach(function (card) {
        const dataLimiteStr = card.dataset.expira;
        const tagDias = card.querySelector('.tag-dias');
        if (!dataLimiteStr || !tagDias) return;

        const dataLimite = new Date(dataLimiteStr + 'T00:00:00');
        const diasRestantes = Math.ceil((dataLimite - hoje) / (1000 * 60 * 60 * 24));

        if (diasRestantes <= 0) {
            card.dataset.expirado = 'true';
            card.style.opacity = '0.55';
            tagDias.textContent = 'Oferta encerrada — Novo prato em breve';
            tagDias.style.backgroundColor = '#FEE2E2';
            tagDias.style.color = '#DC2626';
        } else {
            tagDias.textContent = diasRestantes === 1
                ? 'Último dia para encerrar!'
                : diasRestantes + ' Dias para encerrar';
        }
    });
}

verificarValidadeOfertas();

document.addEventListener('click', function (e) {
    const cardOferta = e.target.closest('.card-oferta');
    if (!cardOferta) return;

    const nome = cardOferta.querySelector('h3').textContent;

    if (cardOferta.dataset.expirado === 'true') {
        if (typeof mostrarToast === 'function') {
            mostrarToast('⏳ Esta promoção já encerrou! Em breve teremos um novo prato aqui.');
        }
        return;
    }

    const precoOriginal = parseFloat(cardOferta.dataset.preco || '80');
    const textoDesconto = cardOferta.querySelector('.badge-desconto').textContent;
    const porcentagem = parseFloat(textoDesconto.replace('%', '')) || 0;
    const precoComDesconto = precoOriginal - (precoOriginal * (porcentagem / 100));

    const htmlOferta =
        '<p style="margin-bottom: 14px; font-size: 1rem;">' +
        'De <del style="color: #9CA3AF;">R$ ' + precoOriginal.toFixed(2).replace('.', ',') + '</del> ' +
        'por <strong style="color: #F59E0B; font-size: 1.25rem;">R$ ' + precoComDesconto.toFixed(2).replace('.', ',') + '</strong> (' + textoDesconto + ' OFF)' +
        '</p>' +
        '<button type="button" class="modal-btn-confirmar" id="btn-confirmar-oferta">Quero Aproveitar e Adicionar ao Pedido</button>';

    if (typeof abrirModal === 'function') {
        abrirModal('🔥 Oferta Especial: ' + nome, 'Aproveite esta promoção antes que o prazo acabe:', htmlOferta);
    }

    const btnConfirmar = document.getElementById('btn-confirmar-oferta');
    if (btnConfirmar) {
        btnConfirmar.addEventListener('click', function () {
            if (typeof carrinho !== 'undefined') {
                carrinho.push({
                    nome: nome + ' (' + textoDesconto + ' OFF)',
                    preco: precoComDesconto
                });
                if (typeof atualizarCarrinho === 'function') atualizarCarrinho();
            }
            if (typeof fecharModal === 'function') fecharModal();
            if (typeof mostrarToast === 'function') {
                mostrarToast('🛒 "' + nome + '" adicionado com desconto!');
            }
        });
    }
});