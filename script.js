// =========================================
// DADOS COMPLETOS DOS PRODUTOS - CORRIGIDO
// =========================================
const produtos = [
    // Smash Burgers Artesanal (1-7)
    { id: 1, nome: "Smash Simples", descricao: "Pão, carne de 90g, cheddar cremoso e maionese.", preco: 21.00, imagem: "smash simples.jpeg", categoria: "smash" },
    { id: 2, nome: "Smash Cheddar", descricao: "Pão, carne de 90g, bacon, cheddar cremoso, alface, tomate e maionese.", preco: 28.00, imagem: "smash cheddar.jpeg", categoria: "smash" },
    { id: 3, nome: "Smash Catupiry", descricao: "Pão, carne de 90g, bacon, catupiry cremoso, alface, tomate e maionese.", preco: 28.00, imagem: "smash catupiry.jpeg", categoria: "smash" },
    { id: 4, nome: "Smash Salada", descricao: "Pão, carne de 90g, cheddar cremoso, calabresa, maionese, alface e tomate.", preco: 23.00, imagem: "smash salada.jpeg", categoria: "smash" },
    { id: 5, nome: "Smash Duplo", descricao: "Pão, duas carne de 90g, cheddar cremoso, bacon e maionese.", preco: 35.00, imagem: "smash duplo.jpeg", categoria: "smash" },
    { id: 6, nome: "Smash Triplo", descricao: "Pão, três carnes de 90g, bacon, cheddar cremoso e maionese.", preco: 40.00, imagem: "smash triplo.jpeg", categoria: "smash" },
    { id: 7, nome: "Smash Duplo Catupiry", descricao: "Pão, duas carne de 90g, catupiry cremoso, bacon e maionese.", preco: 35.00, imagem: "smash duplo catupiry.jpeg", categoria: "smash" },

    // GB Artesanal (8-12)
    { id: 8, nome: "GB Kids", descricao: "Pão, carne de 150g, cheddar cremoso e maionese. Acompanha batata frita P", preco: 28.00, imagem: "kids.jpeg", categoria: "gb" },
    { id: 9, nome: "GB Salada", descricao: "Pão, carne de 150g, calabresa, cheddar cremoso, maionese, alface, tomate. Acompanha batata frita P", preco: 32.00, imagem: "gb salada.jpeg", categoria: "gb" },
    { id: 10, nome: "GB Bacon", descricao: "Pão, carne de 150g, bacon, ovo, cheddar e maionese. Acompanha batata frita P", preco: 34.00, imagem: "gb bacon.jpeg", categoria: "gb" },
    { id: 11, nome: "GB Catupiry", descricao: "Pão, carne de 150g, bacon, Catupiry, alface, tomate e maionese. Acompanha batata frita P", preco: 33.00, imagem: "gb catupiry.jpeg", categoria: "gb" },
    { id: 12, nome: "GB Duplo", descricao: "Pão, duas carne de 150g, cheddar cremoso e maionese. Acompanha batata frita P", preco: 39.00, imagem: "gb duplo.jpeg", categoria: "gb" },

    // Hambúrguer Tradicional (13-16)
    { id: 13, nome: "X-Egg", descricao: "Pão, hambúrguer de boi 90g, presunto, mussarela, ovo, barbecue, maionese e ketchup.", preco: 18.00, imagem: "x-egg.jpeg", categoria: "tradicional" },
    { id: 14, nome: "X-Salada", descricao: "Pão, hambúrguer de boi 90g, presunto, mussarela, ovo, calabresa, barbecue, maionese, ketchup, alface e tomate.", preco: 23.00, imagem: "x-salada.jpeg", categoria: "tradicional" },
    { id: 15, nome: "X-Bacon", descricao: "Pão, hamburguer de boi 90g, presunto, mussarela, ovo, bacon, barbecue, maionese e ketchup.", preco: 23.00, imagem: "x-bacon.jpeg", categoria: "tradicional" },
    { id: 16, nome: "X-Tudão", descricao: "Pão, duas hambúrguer de boi 90g, presunto, mussarela, ovo, bacon, calabresa, alface, tomate, barbecue, maionese e ketchup.", preco: 28.00, imagem: "x-tudo.jpeg", categoria: "tradicional" },

    // Combos e Porções (17-23) - CORRIGIDO
    { id: 17, nome: "Combo Casal", descricao: "2 deliciosos Smash cheddar + porção de batata frita, (cheddar, catupiry ou mussarela), bacon picado e calabresa.", preco: 90.00, imagem: "combo-casal.jpeg", categoria: "combos" },
    { id: 18, nome: "Combo Casal com Frango", descricao: "2 deliciosos Smash cheddar + porção de batata frita, (cheddar, catupiry ou mussarela), bacon picado e calabresa e frango empanado.", preco: 110.00, imagem: "combo-casal-frango.jpeg", categoria: "combos" },
    { id: 19, nome: "Combo 1 Artesanal", descricao: "2 smash simples + porção de batata frita, (cheddar, catupiry ou mussarela), bacon picado e calabresa.", preco: 77.00, imagem: "combo-1.jpeg", categoria: "combos" },
    { id: 20, nome: "Combo 2 Artesanal", descricao: "2 smash simples + porção de batata frita, (cheddar, catupiry ou mussarela), bacon picado e calabresa e frango empanado.", preco: 97.00, imagem: "combo-2.jpeg", categoria: "combos" },
    { id: 21, nome: "Combo 3 Artesanal", descricao: "4 smash simples + porção de batata frita, (cheddar, catupiry ou mussarela), bacon picado e calabresa e frango empanado.", preco: 139.00, imagem: "combo-3.jpeg", categoria: "combos" },
    { id: 22, nome: "Porção de Batata", descricao: "Batata frita, (cheddar, catupiry ou mussarela), bacon picado e calabresa.", preco: 40.00, imagem: "monte-sua-batata.jpeg", categoria: "combos" },
    { id: 23, nome: "Porção de Batata com Frango", descricao: "Batata frita, (cheddar, catupiry ou mussarela), bacon e calabresa + frango empanado.", preco: 60.00, imagem: "porcao-batata-frango.jpeg", categoria: "combos" },

    // Bebidas (24-29)
    { id: 24, nome: "Mate Couro 1L", descricao: "Sabor guaraná 1 litro.", preco: 7.00, imagem: "mate-couro.jpeg", categoria: "bebidas" },
    { id: 25, nome: "Guaraná 2L", descricao: "Guaraná Antártica 2 litros.", preco: 12.00, imagem: "guarana-2l.jpeg", categoria: "bebidas" },
    { id: 26, nome: "Coca-Cola 2L", descricao: "Coca-Cola 2 litros.", preco: 15.00, imagem: "coca-2l.jpeg", categoria: "bebidas" },
    { id: 27, nome: "Coca-Cola Lata", descricao: "Coca-Cola lata 350ml.", preco: 5.00, imagem: "coca-lata.jpeg", categoria: "bebidas" },
    { id: 28, nome: "Guaraná Antártica Lata", descricao: "Guaraná Antártica lata 350ml.", preco: 5.00, imagem: "guarana-lata.jpeg", categoria: "bebidas" },
    { id: 29, nome: "Água Mineral", descricao: "Água mineral sem gás.", preco: 3.00, imagem: "agua.jpeg", categoria: "bebidas" }
];

// =========================================
// VARIÁVEIS GLOBAIS
// =========================================
let carrinho = [];
let quantidadeAtual = 1;
let categoriaAtual = 'todos';
let observacao = "";
let queijoBatata = "";
let tempoExpiracaoPix = null;
let intervaloVerificacao = null;
let numeroPedido = null;

// =========================================
// FUNÇÕES PRINCIPAIS - CORRIGIDAS
// =========================================

function getCategoriaNome(categoria) {
    const categorias = {
        'smash': 'Smash Burger',
        'gb': 'GB Artesanal',
        'tradicional': 'Tradicional',
        'combos': 'Combo',
        'bebidas': 'Bebida'
    };
    return categorias[categoria] || categoria;
}

function getEmojiCategoria(categoria) {
    const emojis = {
        'smash': '🍔',
        'gb': '🍔',
        'tradicional': '🍔', 
        'combos': '📦',
        'bebidas': '🥤'
    };
    return emojis[categoria] || '🍔';
}

function filtrarCategoria(categoria) {
    // Atualizar botões ativos
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filtrar cards visíveis
    const todosCards = document.querySelectorAll('.card-hamburguer');
    
    todosCards.forEach(card => {
        if (categoria === 'todos' || card.getAttribute('data-categoria') === categoria) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function abrirModal(idProduto) {
    const produto = produtos.find(p => p.id === idProduto);
    if (!produto) {
        alert('❌ Produto não encontrado!');
        return;
    }

    // Verificar se os elementos do modal existem
    if (!document.getElementById('modal-nome')) {
        console.error('Modal não encontrado no HTML');
        return;
    }

    document.getElementById('modal-nome').textContent = produto.nome;
    document.getElementById('modal-descricao').textContent = produto.descricao;
    document.getElementById('modal-preco').textContent = `R$ ${produto.preco.toFixed(2)}`;
    document.getElementById('modal-imagem').src = produto.imagem;
    document.getElementById('modal-imagem').alt = produto.nome;
    
    // CONTROLE DE SELEÇÃO DE QUEIJO
    const selecaoQueijo = document.getElementById('selecao-queijo-batata');
    const produtosComBatata = [8, 9, 10, 11, 12, 17, 18, 19, 20, 21, 22, 23];
    
    if (produtosComBatata.includes(produto.id)) {
        selecaoQueijo.style.display = 'block';
        resetarSelecaoQueijo();
    } else {
        selecaoQueijo.style.display = 'none';
        queijoBatata = "";
    }
    
    // Reseta valores
    quantidadeAtual = 1;
    observacao = "";
    
    document.getElementById('quantidade').textContent = quantidadeAtual;
    document.getElementById('observacao-produto').value = '';
    document.getElementById('contador-caracteres').textContent = '0';
    
    document.getElementById('btn-pedido-modal').setAttribute('data-produto-id', idProduto);
    document.getElementById('modal-produto').style.display = 'block';
}

function fecharModal() {
    document.getElementById('modal-produto').style.display = 'none';
}

function incrementarQuantidade() {
    quantidadeAtual++;
    document.getElementById('quantidade').textContent = quantidadeAtual;
}

function decrementarQuantidade() {
    if (quantidadeAtual > 1) {
        quantidadeAtual--;
        document.getElementById('quantidade').textContent = quantidadeAtual;
    }
}

function resetarSelecaoQueijo() {
    document.querySelectorAll('.btn-queijo').forEach(btn => {
        btn.classList.remove('selecionado');
    });
    queijoBatata = "";
}

function selecionarQueijo(elemento) {
    document.querySelectorAll('.btn-queijo').forEach(btn => {
        btn.classList.remove('selecionado');
    });
    
    elemento.classList.add('selecionado');
    queijoBatata = elemento.getAttribute('data-queijo');
}

function atualizarContadorCaracteres() {
    const textarea = document.getElementById('observacao-produto');
    const contador = document.getElementById('contador-caracteres');
    observacao = textarea.value;
    contador.textContent = observacao.length;
}

function adicionarAoCarrinho() {
    const produtoId = parseInt(document.getElementById('btn-pedido-modal').getAttribute('data-produto-id'));
    const produto = produtos.find(p => p.id === produtoId);
    
    if (!produto) {
        console.error("Produto não encontrado");
        return;
    }

    // Verifica produtos que precisam de seleção de queijo
    const produtosComBatata = [8, 9, 10, 11, 12, 17, 18, 19, 20, 21, 22, 23];
    
    if (produtosComBatata.includes(produtoId) && !queijoBatata) {
        alert('⚠️ Por favor, escolha o tipo de queijo para a batata!');
        return;
    }

    // Cria item do carrinho
    const itemId = `${produtoId}_${queijoBatata}_${Date.now()}`;
    const itemExistente = carrinho.find(item => item.id === itemId);
    
    if (itemExistente) {
        itemExistente.quantidade += quantidadeAtual;
    } else {
        carrinho.push({
            id: itemId,
            produtoId: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: quantidadeAtual,
            queijoBatata: queijoBatata,
            observacao: observacao,
            imagem: produto.imagem
        });
    }

    atualizarContadorCarrinho();
    fecharModal();
    
    let mensagem = `✅ ${quantidadeAtual}x ${produto.nome} adicionado ao carrinho!`;
    if (queijoBatata) {
        mensagem += `\n🧀 Queijo: ${queijoBatata}`;
    }
    if (observacao) {
        mensagem += `\n📝 Observação: ${observacao}`;
    }
    
    // Mostrar notificação
    mostrarNotificacao(mensagem);
}

function mostrarNotificacao(mensagem) {
    // Criar elemento de notificação
    const notificacao = document.createElement('div');
    notificacao.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        animation: slideIn 0.3s ease;
        max-width: 300px;
    `;
    
    notificacao.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 1.2rem;">✅</span>
            <span>${mensagem.split('\n')[0]}</span>
        </div>
    `;
    
    document.body.appendChild(notificacao);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notificacao.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notificacao.parentNode) {
                notificacao.parentNode.removeChild(notificacao);
            }
        }, 300);
    }, 3000);
}

function atualizarContadorCarrinho() {
    const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
    const contador = document.getElementById('contador-carrinho');
    if (contador) {
        contador.textContent = totalItens;
        
        // Mostrar/ocultar contador
        if (totalItens > 0) {
            contador.style.display = 'flex';
        } else {
            contador.style.display = 'none';
        }
    }
}

function abrirCarrinho() {
    if (carrinho.length === 0) {
        alert('🛒 Seu carrinho está vazio! Adicione alguns produtos primeiro.');
        return;
    }

    const itensCarrinho = document.getElementById('itens-carrinho');
    if (!itensCarrinho) {
        console.error('Elemento itens-carrinho não encontrado');
        return;
    }
    
    itensCarrinho.innerHTML = '';
    
    let subtotal = 0;

    carrinho.forEach((item) => {
        const itemTotal = item.preco * item.quantidade;
        subtotal += itemTotal;

        const itemElement = document.createElement('div');
        itemElement.className = 'item-carrinho';
        itemElement.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px;
            background: rgba(255,255,255,0.05);
            border-radius: 8px;
            margin-bottom: 10px;
        `;
        
        let infoExtra = '';
        if (item.queijoBatata) {
            infoExtra += `<p style="margin: 5px 0 0 0; color: #ffc107; font-size: 12px;">🧀 Queijo: ${item.queijoBatata}</p>`;
        }
        if (item.observacao) {
            infoExtra += `<p style="margin: 5px 0 0 0; color: #ffc107; font-size: 12px;">📝 ${item.observacao}</p>`;
        }

        itemElement.innerHTML = `
            <div style="display: flex; align-items: center; gap: 15px; flex: 1;">
                <img src="${item.imagem}" alt="${item.nome}" style="width: 60px; height: 60px; border-radius: 8px; object-fit: cover;"
                     onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiByeD0iOCIgZmlsbD0iIzMzMyIvPgo8dGV4dCB4PSIzMCIgeT0iMzUiIGZpbGw9IiM4ODgiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+57uE5LqM5Lq6PC90ZXh0Pgo8L3N2Zz4K'">
                <div style="flex: 1;">
                    <h4 style="margin: 0 0 5px 0; color: white; font-size: 16px;">${item.nome}</h4>
                    <p style="margin: 0; color: #ccc; font-size: 14px;">${item.quantidade}x R$ ${item.preco.toFixed(2)}</p>
                    ${infoExtra}
                </div>
            </div>
            <div style="display: flex; align-items: center; gap: 15px;">
                <span style="color: white; font-weight: bold; font-size: 16px;">R$ ${itemTotal.toFixed(2)}</span>
                <button onclick="removerDoCarrinho('${item.id}')" style="background: #dc3545; color: white; border: none; padding: 8px 12px; border-radius: 5px; cursor: pointer; font-size: 12px;">🗑️</button>
            </div>
        `;

        itensCarrinho.appendChild(itemElement);
    });

    // Calcula totais
    const taxaEntrega = 5.00;
    const total = subtotal + taxaEntrega;

    document.getElementById('subtotal').textContent = `R$ ${subtotal.toFixed(2)}`;
    document.getElementById('taxa-entrega').textContent = `R$ ${taxaEntrega.toFixed(2)}`;
    document.getElementById('total-geral').textContent = `R$ ${total.toFixed(2)}`;

    // Esconde seção PIX inicialmente
    const pagamentoPix = document.getElementById('pagamento-pix');
    const botoesFinalizacao = document.querySelector('.botoes-finalizacao');
    
    if (pagamentoPix) pagamentoPix.style.display = 'none';
    if (botoesFinalizacao) botoesFinalizacao.style.display = 'grid';

    document.getElementById('modal-carrinho').style.display = 'block';
}

function removerDoCarrinho(itemId) {
    carrinho = carrinho.filter(item => item.id !== itemId);
    atualizarContadorCarrinho();
    
    // Se ainda há itens no carrinho, atualiza a visualização
    if (carrinho.length > 0) {
        abrirCarrinho();
    } else {
        // Se o carrinho está vazio, fecha o modal
        fecharCarrinho();
        alert('🛒 Carrinho esvaziado!');
    }
}

function fecharCarrinho() {
    document.getElementById('modal-carrinho').style.display = 'none';
}

function limparCarrinho() {
    carrinho = [];
    atualizarContadorCarrinho();
    fecharCarrinho();
    alert('🛒 Carrinho limpo!');
}

// =========================================
// FUNÇÃO QUE ESTAVA FALTANDO
// =========================================

function calcularTotal() {
    const subtotal = carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
    const taxaEntrega = 5.00;
    return subtotal + taxaEntrega;
}

// =========================================
// SISTEMA PIX COM COMPROVANTE - CORRIGIDO
// =========================================

function finalizarComPix() {
    const {nome, telefone, endereco, cidade} = validarDadosEntrega();
    if (!nome) return;

    // Gerar número do pedido
    numeroPedido = 'GB' + Date.now().toString().slice(-6);
    
    // Prepara modal PIX com upload de comprovante
    prepararModalPixComComprovante();
    
    document.getElementById('pagamento-pix').style.display = 'block';
    document.querySelector('.botoes-finalizacao').style.display = 'none';
}

function validarDadosEntrega() {
    const nome = document.getElementById('nome-cliente').value;
    const telefone = document.getElementById('telefone').value;
    const endereco = document.getElementById('endereco').value;
    const cidade = document.getElementById('cidade').value;
    
    if (!nome || !telefone || !endereco || !cidade) {
        alert('⚠️ Preencha todos os campos do formulário de entrega!');
        return {};
    }
    
    return {nome, telefone, endereco, cidade};
}

function prepararModalPixComComprovante() {
    const total = calcularTotal();
    const agora = new Date();
    tempoExpiracaoPix = new Date(agora.getTime() + 30 * 60 * 1000); // 30 minutos
    
    // HTML completo do sistema de comprovante
    const comprovanteHTML = `
        <div id="timer-pix" style="background: linear-gradient(135deg, #ff6b00, #ff3838); padding: 20px; border-radius: 10px; text-align: center; color: white; margin-bottom: 20px;">
            <h4 style="margin: 0 0 5px 0;">⏰ PAGUE EM ATÉ 30 MINUTOS</h4>
            <div id="contador-tempo" style="font-size: 1.8rem; font-weight: bold; margin: 10px 0;">
                30:00
            </div>
            <p style="margin: 5px 0 0 0; font-size: 0.9rem;">
                Pedido: <strong>${numeroPedido}</strong> • Valor: <strong>R$ ${total.toFixed(2)}</strong>
            </p>
        </div>
        
        <div class="info-pix" style="margin: 20px 0;">
            <h4 style="text-align: center; margin-bottom: 15px;">💰 DADOS PARA PAGAMENTO PIX</h4>
            
            <div style="background: #1a1a1a; padding: 15px; border-radius: 8px; border: 1px solid #333; margin-bottom: 15px;">
                <h5 style="margin: 0 0 10px 0; color: #ffd700;">Chave PIX (Copie e Cole):</h5>
                <div class="chave-pix" id="chave-pix-display" style="background: #2a2a2a; padding: 12px; border-radius: 6px; font-family: monospace; word-break: break-all; color: #00ff88;">
                    goodburguer@email.com
                </div>
                <button class="btn-copiar-chave" onclick="copiarChavePix()" style="width: 100%; margin-top: 10px; padding: 12px; background: linear-gradient(135deg, #0099ff, #0066cc); color: white; border: none; border-radius: 6px; cursor: pointer;">
                    📋 Copiar Chave PIX
                </button>
            </div>
            
            <div style="background: #1a1a1a; padding: 15px; border-radius: 8px; border: 1px solid #333;">
                <h5 style="margin: 0 0 15px 0; color: #ffd700; text-align: center;">📎 ENVIE SEU COMPROVANTE AQUI</h5>
                
                <div id="area-upload" style="border: 2px dashed #0099ff; border-radius: 8px; padding: 20px; text-align: center; cursor: pointer; transition: all 0.3s; margin-bottom: 15px;">
                    <div id="upload-placeholder">
                        <div style="font-size: 3rem; margin-bottom: 10px;">📎</div>
                        <p style="margin: 0; color: #ccc;">Clique aqui ou arraste o comprovante</p>
                        <p style="margin: 5px 0 0 0; font-size: 0.8rem; color: #888;">(Print da tela ou foto do app)</p>
                    </div>
                    <input type="file" id="input-comprovante" accept="image/*,.pdf" style="display: none;">
                    <div id="preview-comprovante" style="display: none;"></div>
                </div>
                
                <div id="info-comprovante" style="background: rgba(0,255,136,0.1); padding: 10px; border-radius: 5px; border: 1px solid #00ff88; margin-bottom: 15px; display: none;">
                    <p style="margin: 0; color: #00ff88; text-align: center;">
                        ✅ <strong>Comprovante anexado!</strong> Agora envie o pedido.
                    </p>
                </div>
                
                <textarea id="observacao-pagamento" placeholder="Alguma observação sobre o pagamento? (opcional)" style="width: 100%; padding: 10px; border: 1px solid #333; border-radius: 5px; background: #2a2a2a; color: white; margin-bottom: 15px; resize: vertical;"></textarea>
                
                <button id="btn-enviar-comprovante" onclick="enviarComprovante()" style="width: 100%; padding: 15px; background: linear-gradient(135deg, #6c757d, #495057); color: white; border: none; border-radius: 8px; font-size: 1.1rem; cursor: not-allowed;" disabled>
                    📤 ENVIAR COMPROVANTE E FINALIZAR
                </button>
            </div>
        </div>
    `;
    
    document.getElementById('pagamento-pix').innerHTML = comprovanteHTML;
    
    // Configurar upload
    configurarUploadComprovante();
    
    // Iniciar timer
    iniciarContagemRegressiva();
}

function configurarUploadComprovante() {
    const areaUpload = document.getElementById('area-upload');
    const inputFile = document.getElementById('input-comprovante');
    const preview = document.getElementById('preview-comprovante');
    const placeholder = document.getElementById('upload-placeholder');
    const btnEnviar = document.getElementById('btn-enviar-comprovante');
    
    if (!areaUpload) return;
    
    // Clique na área
    areaUpload.addEventListener('click', () => {
        inputFile.click();
    });
    
    // Arrastar e soltar
    areaUpload.addEventListener('dragover', (e) => {
        e.preventDefault();
        areaUpload.style.background = 'rgba(0,153,255,0.1)';
        areaUpload.style.borderColor = '#00ff88';
    });
    
    areaUpload.addEventListener('dragleave', () => {
        areaUpload.style.background = '';
        areaUpload.style.borderColor = '#0099ff';
    });
    
    areaUpload.addEventListener('drop', (e) => {
        e.preventDefault();
        areaUpload.style.background = '';
        areaUpload.style.borderColor = '#0099ff';
        
        if (e.dataTransfer.files.length > 0) {
            processarArquivo(e.dataTransfer.files[0]);
        }
    });
    
    // Seleção de arquivo
    inputFile.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            processarArquivo(e.target.files[0]);
        }
    });
    
    function processarArquivo(arquivo) {
        // Validar tipo e tamanho
        if (!arquivo.type.match('image.*') && arquivo.type !== 'application/pdf') {
            alert('❌ Por favor, envie apenas imagens ou PDF!');
            return;
        }
        
        if (arquivo.size > 5 * 1024 * 1024) { // 5MB
            alert('❌ Arquivo muito grande! Envie uma imagem de até 5MB.');
            return;
        }
        
        // Mostrar preview
        if (arquivo.type.match('image.*')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                preview.innerHTML = `
                    <div style="text-align: center;">
                        <img src="${e.target.result}" style="max-width: 200px; max-height: 200px; border-radius: 5px; border: 2px solid #00ff88;">
                        <p style="margin: 10px 0 0 0; color: #00ff88;">
                            ✅ ${arquivo.name}<br>
                            <small>Clique para trocar</small>
                        </p>
                    </div>
                `;
                placeholder.style.display = 'none';
                preview.style.display = 'block';
                document.getElementById('info-comprovante').style.display = 'block';
                btnEnviar.disabled = false;
                btnEnviar.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
                btnEnviar.style.cursor = 'pointer';
            };
            reader.readAsDataURL(arquivo);
        } else {
            // PDF
            preview.innerHTML = `
                <div style="text-align: center;">
                    <div style="font-size: 3rem; margin-bottom: 10px;">📄</div>
                    <p style="margin: 0; color: #00ff88;">
                        ✅ ${arquivo.name}<br>
                        <small>Clique para trocar</small>
                    </p>
                </div>
            `;
            placeholder.style.display = 'none';
            preview.style.display = 'block';
            document.getElementById('info-comprovante').style.display = 'block';
            btnEnviar.disabled = false;
            btnEnviar.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
            btnEnviar.style.cursor = 'pointer';
        }
    }
}

function iniciarContagemRegressiva() {
    intervaloVerificacao = setInterval(() => {
        const agora = new Date();
        const diferenca = tempoExpiracaoPix - agora;
        
        if (diferenca <= 0) {
            // TEMPO ESGOTADO
            clearInterval(intervaloVerificacao);
            tempoExpirado();
            return;
        }
        
        const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);
        
        document.getElementById('contador-tempo').textContent = 
            `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
            
        // Mudar cor quando faltar 5 minutos
        if (minutos < 5) {
            document.getElementById('timer-pix').style.background = 'linear-gradient(135deg, #ff4757, #ff3838)';
        }
        
    }, 1000);
}

function tempoExpirado() {
    document.getElementById('contador-tempo').textContent = '00:00';
    document.getElementById('timer-pix').innerHTML = `
        <div style="text-align: center;">
            <h4 style="margin: 0 0 10px 0; color: white;">❌ TEMPO ESGOTADO</h4>
            <p style="margin: 0; color: white;">O pedido foi cancelado automaticamente</p>
        </div>
    `;
    
    const btnEnviar = document.getElementById('btn-enviar-comprovante');
    btnEnviar.innerHTML = '⏰ TEMPO ESGOTADO';
    btnEnviar.style.background = 'linear-gradient(135deg, #dc3545, #c82333)';
    btnEnviar.disabled = true;
    
    // Limpar carrinho após 5 segundos
    setTimeout(() => {
        alert('⏰ Tempo para pagamento PIX esgotado. Pedido cancelado.');
        fecharCarrinho();
        carrinho = [];
        atualizarContadorCarrinho();
    }, 5000);
}

function copiarChavePix() {
    const chavePix = "goodburguer@email.com"; // SUBSTITUIR PELA CHAVE REAL
    navigator.clipboard.writeText(chavePix).then(() => {
        const btn = document.querySelector('.btn-copiar-chave');
        const originalText = btn.textContent;
        btn.textContent = '✅ CHAVE COPIADA!';
        btn.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = 'linear-gradient(135deg, #0099ff, #0066cc)';
        }, 3000);
    });
}

function enviarComprovante() {
    const inputFile = document.getElementById('input-comprovante');
    const observacaoPagamento = document.getElementById('observacao-pagamento').value;
    
    if (!inputFile.files.length) {
        alert('❌ Por favor, anexe o comprovante do PIX!');
        return;
    }
    
    // Desabilitar botão durante envio
    const btnEnviar = document.getElementById('btn-enviar-comprovante');
    btnEnviar.innerHTML = '⏳ ENVIANDO...';
    btnEnviar.disabled = true;
    
    // Parar timer
    if (intervaloVerificacao) {
        clearInterval(intervaloVerificacao);
    }
    
    // Preparar dados para WhatsApp
    const total = calcularTotal();
    const nomeCliente = document.getElementById('nome-cliente').value;
    const telefone = document.getElementById('telefone').value;
    const endereco = document.getElementById('endereco').value;
    const cidade = document.getElementById('cidade').value;
    
    // Montar mensagem do pedido
    let mensagem = `✅ *PEDIDO CONFIRMADO - GOODBURGUER* 🍔\n\n`;
    mensagem += `📋 *Nº do Pedido:* ${numeroPedido}\n`;
    mensagem += `💰 *Valor Total:* R$ ${total.toFixed(2)}\n\n`;
    
    mensagem += `👤 *Dados do Cliente:*\n`;
    mensagem += `• Nome: ${nomeCliente}\n`;
    mensagem += `• Telefone: ${telefone}\n`;
    mensagem += `• Endereço: ${endereco}\n`;
    mensagem += `• Cidade: ${cidade}\n\n`;
    
    mensagem += `🛒 *Itens do Pedido:*\n`;
    carrinho.forEach((item, index) => {
        mensagem += `${index + 1}. ${item.quantidade}x ${item.nome} - R$ ${(item.preco * item.quantidade).toFixed(2)}\n`;
        if (item.queijoBatata) {
            mensagem += `   🧀 Queijo: ${item.queijoBatata}\n`;
        }
        if (item.observacao) {
            mensagem += `   📝 Obs: ${item.observacao}\n`;
        }
        mensagem += `\n`;
    });
    
    mensagem += `💳 *Pagamento:* PIX\n`;
    mensagem += `📱 *Comprovante anexado*\n`;
    
    if (observacaoPagamento) {
        mensagem += `\n📋 *Observação do Pagamento:* ${observacaoPagamento}\n`;
    }
    
    mensagem += `\n⏰ *Pedido realizado em:* ${new Date().toLocaleString('pt-BR')}`;
    
    // Codificar mensagem para URL do WhatsApp
    const mensagemCodificada = encodeURIComponent(mensagem);
    const numeroWhatsApp = "5599999999999"; // SUBSTITUA PELO NÚMERO REAL
    
    // Criar link do WhatsApp
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;
    
    // Abrir WhatsApp
    window.open(urlWhatsApp, '_blank');
    
    // Limpar carrinho e fechar modal após 2 segundos
    setTimeout(() => {
        alert('🎉 Pedido enviado com sucesso! Obrigado pela preferência!');
        fecharCarrinho();
        carrinho = [];
        atualizarContadorCarrinho();
        
        // Limpar formulário
        document.getElementById('nome-cliente').value = '';
        document.getElementById('telefone').value = '';
        document.getElementById('endereco').value = '';
        document.getElementById('cidade').value = '';
    }, 2000);
}

// =========================================
// FUNÇÃO ALTERNATIVA SIMPLES
// =========================================

function finalizarPedidoWhatsApp() {
    const {nome, telefone, endereco, cidade} = validarDadosEntrega();
    if (!nome) return;
    
    const total = calcularTotal();
    numeroPedido = 'GB' + Date.now().toString().slice(-6);
    
    let mensagem = `🍔 *NOVO PEDIDO - GOODBURGUER* 🍔\n\n`;
    mensagem += `📋 *Nº do Pedido:* ${numeroPedido}\n`;
    mensagem += `💰 *Valor Total:* R$ ${total.toFixed(2)}\n\n`;
    
    mensagem += `👤 *Dados do Cliente:*\n`;
    mensagem += `• Nome: ${nome}\n`;
    mensagem += `• Telefone: ${telefone}\n`;
    mensagem += `• Endereço: ${endereco}\n`;
    mensagem += `• Cidade: ${cidade}\n\n`;
    
    mensagem += `🛒 *Itens do Pedido:*\n`;
    carrinho.forEach((item, index) => {
        mensagem += `${index + 1}. ${item.quantidade}x ${item.nome} - R$ ${(item.preco * item.quantidade).toFixed(2)}\n`;
        if (item.queijoBatata) {
            mensagem += `   🧀 Queijo: ${item.queijoBatata}\n`;
        }
        if (item.observacao) {
            mensagem += `   📝 Obs: ${item.observacao}\n`;
        }
    });
    
    mensagem += `\n💳 *Forma de Pagamento:* PIX\n`;
    mensagem += `📧 *Chave PIX:* goodburguer@email.com\n\n`;
    mensagem += `⚠️ *Enviar comprovante para este mesmo número*`;
    
    const mensagemCodificada = encodeURIComponent(mensagem);
    const numeroWhatsApp = "5599999999999"; // SUBSTITUA PELO NÚMERO REAL
    
    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`, '_blank');
    
    // Limpar carrinho
    setTimeout(() => {
        carrinho = [];
        atualizarContadorCarrinho();
        fecharCarrinho();
    }, 1000);
}

// =========================================
// INICIALIZAÇÃO
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    // Adicionar event listeners aos botões de filtro
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const categoria = this.getAttribute('data-categoria');
            filtrarCategoria(categoria);
        });
    });
    
    // Inicializar contador do carrinho
    atualizarContadorCarrinho();
    
    console.log('✅ Sistema do carrinho inicializado!');
});

// =========================================
// CSS PARA ANIMAÇÕES
// =========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);