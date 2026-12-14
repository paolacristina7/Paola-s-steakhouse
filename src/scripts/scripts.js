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

    if (el.closest('#btn-adicionar-itens') || el.closest('.card-adicionar-item')) {
        const html =
            '<div class="lista-opcoes-modal">' +
            '<button type="button" class="opcao-item-modal" data-nome="Prato Costelinha BBQ" data-preco="35.00">Prato Costelinha BBQ — R$ 35,00</button>' +
            '<button type="button" class="opcao-item-modal" data-nome="Macarrão Carbonara C/FiléMig" data-preco="40.00">Macarrão Carbonara C/FiléMig — R$ 40,00</button>' +
            '<button type="button" class="opcao-item-modal" data-nome="Strogonoff de Picanha" data-preco="36.99">Strogonoff de Picanha — R$ 36,99</button>' +
            '<button type="button" class="opcao-item-modal" data-nome="Prato 3 espetos mistos" data-preco="40.00">Prato 3 espetos mistos — R$ 40,00</button>' +
            '<button type="button" class="opcao-item-modal" data-nome="Tábua de Carnes escolha" data-preco="50.00">Tábua de Carnes escolha — R$ 50,00</button>' +
            '<button type="button" class="opcao-item-modal" data-nome="Prato Contra filé a cavalo" data-preco="25.00">Prato Contra filé a cavalo — R$ 25,00</button>' +
            '</div>';
        abrirModal('🥩 Adicionar ao Pedido', 'Clique em um prato:', html);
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

    if (el.classList.contains('btn-remover-item')) {
        carrinho.splice(Number(el.dataset.index), 1);
        atualizarCarrinho();
        mostrarToast('🗑️ Item removido.');
        return;
    }

    if (el.classList.contains('btn-pedir-prato')) {
        const card = el.closest('.card-prato');
        carrinho.push({ nome: card.dataset.nome, preco: parseFloat(card.dataset.preco) });
        atualizarCarrinho();
        mostrarToast('🛒 ' + card.dataset.nome + ' adicionado!');
        return;
    }

    const bebida = el.closest('.item-bebida');
    if (bebida) {
        carrinho.push({ nome: bebida.dataset.nome, preco: parseFloat(bebida.dataset.preco) });
        atualizarCarrinho();
        mostrarToast('🥤 ' + bebida.dataset.nome + ' adicionada!');
        return;
    }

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

    if (el.classList.contains('aba')) {
        document.querySelectorAll('.aba').forEach(function (a) { a.classList.remove('ativa'); });
        el.classList.add('ativa');
        return;
    }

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

    if (el.closest('#btn-alterar-unidade')) {
        abrirModal('📍 Unidade', 'Escolha onde retirar:', '<div class="lista-opcoes-modal"><button type="button" class="opcao-item-modal" data-unidade="Unidade Jardins">Unidade Jardins</button><button type="button" class="opcao-item-modal" data-unidade="Unidade Morumbi">Unidade Morumbi</button></div>');
        return;
    }

    const optUnid = el.closest('.opcao-item-modal[data-unidade]');
    if (optUnid) {
        document.getElementById('input-unidade').value = optUnid.dataset.unidade;
        fecharModal();
        mostrarToast('📍 ' + optUnid.dataset.unidade + ' selecionada!');
        return;
    }

    if (el.closest('#btn-agendar')) {
        abrirModal('🕒 Agendar', 'Escolha o horário:', '<input type="time" id="hora-ret" class="modal-input" value="19:30"><button type="button" class="modal-btn-confirmar" id="ok-hora">Confirmar</button>');
        return;
    }

    if (el.id === 'ok-hora') {
        const h = document.getElementById('hora-ret').value;
        fecharModal();
        mostrarToast('🕒 Agendado para ' + h + '!');
        return;
    }

    if (el.closest('#btn-finalizar-pedido')) {
        const nome = document.getElementById('nome-retirada').value.trim();
        if (!carrinho.length) return mostrarToast('⚠️ Adicione um item primeiro.');
        if (!nome) return mostrarToast('⚠️ Digite seu nome para retirada.');
        mostrarToast('🎉 Pedido de ' + nome + ' confirmado!');
        carrinho = [];
        atualizarCarrinho();
    }
});
// === OFERTAS DO TOPO: CONTAGEM DE DIAS, EXPIRAÇÃO E COMPRA COM DESCONTO ===
function verificarValidadeOfertas() {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    document.querySelectorAll('.card-oferta').forEach(function (card) {
        const dataLimiteStr = card.dataset.expira;
        const tagDias = card.querySelector('.tag-dias');
        if (!dataLimiteStr || !tagDias) return;

        const dataLimite = new Date(dataLimiteStr + 'T00:00:00');
        const diffTempo = dataLimite - hoje;
        const diasRestantes = Math.ceil(diffTempo / (1000 * 60 * 60 * 24));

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

// Executa a verificação assim que a página abre
verificarValidadeOfertas();

// Abre janela de interesse de compra ao clicar em qualquer oferta
document.addEventListener('click', function (e) {
    const cardOferta = e.target.closest('.card-oferta');
    if (!cardOferta) return;

    const nome = cardOferta.querySelector('h3').textContent;

    // Bloqueia a compra se o prazo já acabou
    if (cardOferta.dataset.expirado === 'true') {
        mostrarToast('⏳ Esta promoção já encerrou! Em breve teremos um novo prato aqui.');
        return;
    }

    const precoOriginal = parseFloat(cardOferta.dataset.preco || '60');
    const textoDesconto = cardOferta.querySelector('.badge-desconto').textContent;
    const porcentagem = parseFloat(textoDesconto.replace('%', '')) || 0;
    const precoComDesconto = precoOriginal - (precoOriginal * (porcentagem / 100));

    const htmlOferta =
        '<p style="margin-bottom: 14px; font-size: 1rem;">' +
        'De <del style="color: #9CA3AF;">R$ ' + precoOriginal.toFixed(2).replace('.', ',') + '</del> ' +
        'por <strong style="color: #F59E0B; font-size: 1.25rem;">R$ ' + precoComDesconto.toFixed(2).replace('.', ',') + '</strong> (' + textoDesconto + ' OFF)' +
        '</p>' +
        '<button type="button" class="modal-btn-confirmar" id="btn-confirmar-oferta">Quero Aproveitar e Adicionar ao Pedido</button>';

    abrirModal('🔥 Oferta Especial: ' + nome, 'Aproveite esta promoção antes que o prazo acabe:', htmlOferta);

    document.getElementById('btn-confirmar-oferta').addEventListener('click', function () {
        carrinho.push({
            nome: nome + ' (' + textoDesconto + ' OFF)',
            preco: precoComDesconto
        });
        atualizarCarrinho();
        fecharModal();
        mostrarToast('🛒 "' + nome + '" adicionado com desconto!');
    });
});
// === TROCA O TÍTULO PARA "BEBIDAS +18" QUANDO A CORONA APARECER ===
const containerBebidas = document.getElementById('grid-bebidas');
const tituloSecaoBebidas = document.querySelector('.bebidas-topo h2');
const primeiraAlcoolica = document.querySelector('.item-bebida[data-maior="true"]');

if (containerBebidas && tituloSecaoBebidas && primeiraAlcoolica) {
    const observadorBebidas = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                tituloSecaoBebidas.textContent = 'Bebidas +18';
            } else {
                tituloSecaoBebidas.textContent = 'Bebidas para acompanhar:';
            }
        });
    }, {
        root: containerBebidas,
        threshold: 0.4 // Ativa quando 40% da primeira bebida +18 aparecer
    });

    observadorBebidas.observe(primeiraAlcoolica);
}
// === MODAL INTELIGENTE DE TAMANHOS E SABORES PARA TODAS AS BEBIDAS ===
const opcoesBebidas = {
    'Coca-Cola': {
        titulo: '🥤 Coca-Cola',
        subtitulo: 'Escolha o tamanho desejado:',
        maior18: false,
        itens: [
            { nome: 'Coca-Cola Lata (350ml)', preco: 6.50, icone: '🥫' },
            { nome: 'Coca-Cola 1 Litro', preco: 9.50, icone: '🍾' },
            { nome: 'Coca-Cola 2 Litros', preco: 13.00, icone: '🧴' }
        ]
    },
    'Guaraná': {
        titulo: '🥤 Guaraná Antarctica',
        subtitulo: 'Escolha o tamanho desejado:',
        maior18: false,
        itens: [
            { nome: 'Guaraná Lata (350ml)', preco: 6.00, icone: '🥫' },
            { nome: 'Guaraná 1 Litro', preco: 8.50, icone: '🍾' },
            { nome: 'Guaraná 2 Litros', preco: 12.00, icone: '🧴' }
        ]
    },
    'Pepsi': {
        titulo: '🥤 Pepsi',
        subtitulo: 'Escolha o tamanho desejado:',
        maior18: false,
        itens: [
            { nome: 'Pepsi Lata (350ml)', preco: 6.00, icone: '🥫' },
            { nome: 'Pepsi 1 Litro', preco: 8.50, icone: '🍾' },
            { nome: 'Pepsi 2 Litros', preco: 11.50, icone: '🧴' }
        ]
    },
    'Suco Natural Laranja': {
        titulo: '🍊 Suco Natural de Laranja',
        subtitulo: 'Como você prefere servir?',
        maior18: false,
        itens: [
            { nome: 'Suco de Laranja (Copo 400ml)', preco: 9.00, icone: '🥛' },
            { nome: 'Suco de Laranja (Jarra 1L)', preco: 19.00, icone: '🫗' }
        ]
    },
    'Suco Natural Goiaba': {
        titulo: '🍹 Suco Natural de Goiaba',
        subtitulo: 'Como você prefere servir?',
        maior18: false,
        itens: [
            { nome: 'Suco de Goiaba (Copo 400ml)', preco: 9.00, icone: '🥛' },
            { nome: 'Suco de Goiaba (Jarra 1L)', preco: 19.00, icone: '🫗' }
        ]
    },
    'Suco Natural Abacaxi com Hortelã': {
        titulo: '🍍 Suco de Abacaxi com Hortelã',
        subtitulo: 'Como você prefere servir?',
        maior18: false,
        itens: [
            { nome: 'Suco Abacaxi c/ Hortelã (Copo 400ml)', preco: 10.00, icone: '🥛' },
            { nome: 'Suco Abacaxi c/ Hortelã (Jarra 1L)', preco: 21.00, icone: '🫗' }
        ]
    },
    'Gin Sabores': {
        titulo: '🍸 Gin Sabores (+18)',
        subtitulo: 'Escolha o sabor (venda proibida para menores de 18 anos):',
        maior18: true,
        itens: [
            { nome: 'Gin Morango', preco: 24.00, icone: '🍓' },
            { nome: 'Gin Maracujá', preco: 24.00, icone: '🍋' },
            { nome: 'Gin Tropical', preco: 24.00, icone: '🍍' },
            { nome: 'Gin Melancia', preco: 24.00, icone: '🍉' }
        ]
    },
    'Caipirinha': {
        titulo: '🍹 Caipirinha (+18)',
        subtitulo: 'Escolha o sabor (venda proibida para menores de 18 anos):',
        maior18: true,
        itens: [
            { nome: 'Caipirinha de Limão', preco: 19.00, icone: '🍋' },
            { nome: 'Caipirinha de Morango', preco: 19.00, icone: '🍓' },
            { nome: 'Caipirinha de Maracujá', preco: 19.00, icone: '🥭' },
            { nome: 'Caipirinha de Abacaxi', preco: 19.00, icone: '🍍' }
        ]
    }
};

document.addEventListener('click', function (e) {
    const bebidaCard = e.target.closest('.item-bebida');
    if (!bebidaCard) return;

    const nomeBebida = bebidaCard.dataset.nome;
    const config = opcoesBebidas[nomeBebida];
    if (!config) return; // Cervejas e Ice's seguem o fluxo normal

    e.stopImmediatePropagation();

    const botoesHtml = '<div class="lista-opcoes-modal">' +
        config.itens.map(function (opcao) {
            const precoFmt = opcao.preco.toFixed(2).replace('.', ',');
            return '<button type="button" class="opcao-item-modal" data-escolha="' + opcao.nome + '" data-valor="' + opcao.preco + '">' +
                opcao.icone + ' ' + opcao.nome + ' — R$ ' + precoFmt +
                '</button>';
        }).join('') +
        '</div>';

    abrirModal(config.titulo, config.subtitulo, botoesHtml);

    document.querySelectorAll('.opcao-item-modal[data-escolha]').forEach(function (botao) {
        botao.addEventListener('click', function () {
            const itemEscolhido = botao.dataset.escolha;
            const valorEscolhido = parseFloat(botao.dataset.valor);

            carrinho.push({ nome: itemEscolhido, preco: valorEscolhido });
            atualizarCarrinho();
            fecharModal();
            mostrarToast('🥤 "' + itemEscolhido + '" adicionado ao pedido!');
        });
    });
}, true);

window.addEventListener('DOMContentLoaded', function () {
    const btnLupa = document.querySelector('.btn-pesquisa');
    if (!btnLupa) return;

    btnLupa.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();

        abrirModal(
            '🔍 Buscar no Cardápio',
            'Digite o nome do corte, prato ou bebida que você procura:',
            '<input type="text" id="campo-busca-prato" class="modal-input" placeholder="Ex: Picanha, Costelinha, Coca-Cola...">' +
            '<button type="button" class="modal-btn-confirmar" id="confirmar-busca">Buscar</button>'
        );

        const campo = document.getElementById('campo-busca-prato');
        const btnOk = document.getElementById('confirmar-busca');
        if (campo) campo.focus();

        if (btnOk) {
            btnOk.addEventListener('click', function () {
                const termo = campo.value.trim();
                if (!termo) {
                    mostrarToast('⚠️ Digite o nome de um prato para buscar.');
                    return;
                }
                fecharModal();
                mostrarToast('🥩 Buscando "' + termo + '" no cardápio...');
                const pratos = document.querySelector('.principais-pedidos');
                if (pratos) pratos.scrollIntoView({ behavior: 'smooth' });
            });
        }
    });
});