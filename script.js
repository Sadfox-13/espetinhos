// Array para armazenar os itens do carrinho
let carrinho = [];

// 1. Mapeamento dos elementos HTML importantes
const listaCarrinho = document.getElementById('lista-carrinho');
const totalCarrinhoElemento = document.getElementById('total-carrinho');
const finalizarBotao = document.getElementById('finalizar-pedido');
const itensDoMenu = document.querySelectorAll('.item-card');
// **IMPORTANTE: COLOQUE SEU NÚMERO DE TELEFONE AQUI**
// Formato: 55 + DDD + Número (ex: '5511987654321')
const numeroWhatsApp = '5511999999999'; 

// ####################################
// FUNÇÃO PARA ATUALIZAR O CARRINHO NA TELA
// ####################################
function atualizarCarrinhoHTML() {
    listaCarrinho.innerHTML = ''; // Limpa a lista atual

    if (carrinho.length === 0) {
        listaCarrinho.innerHTML = '<li>Nenhum item no carrinho.</li>';
        totalCarrinhoElemento.textContent = 'R$ 0,00';
        finalizarBotao.disabled = true;
        return;
    }

    let total = 0;
    
    // Adiciona cada item do array 'carrinho' à lista HTML
    carrinho.forEach(item => {
        const li = document.createElement('li');
        // Exibe a quantidade, nome e o preço total do item
        li.textContent = `${item.quantidade}x ${item.nome} - R$ ${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}`;
        listaCarrinho.appendChild(li);

        total += item.preco * item.quantidade;
    });

    // Atualiza o total e habilita/desabilita o botão
    totalCarrinhoElemento.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    finalizarBotao.disabled = false;
}

// ####################################
// FUNÇÃO PARA ADICIONAR ITEM AO CARRINHO
// ####################################
function adicionarAoCarrinho(event) {
    const card = event.target.closest('.item-card');
    
    // Pega os dados básicos do HTML
    const nomeBase = card.dataset.nome;
    const preco = parseFloat(card.dataset.preco);

    let nomeCompleto = nomeBase;
    
    // Verifica se existe a opção de Ponto da Carne
    const selectPonto = card.querySelector('.ponto-carne');
    if (selectPonto) {
        const ponto = selectPonto.value;
        nomeCompleto += ` (${ponto})`;
    }

    // Procura se o item (com a mesma opção de ponto) já existe no carrinho
    const itemExistente = carrinho.find(item => item.nome === nomeCompleto);

    if (itemExistente) {
        // Se existir, apenas aumenta a quantidade
        itemExistente.quantidade += 1;
    } else {
        // Se for um item novo, adiciona
        carrinho.push({
            nome: nomeCompleto,
            preco: preco,
            quantidade: 1
        });
    }

    atualizarCarrinhoHTML();
}

// ####################################
// FUNÇÃO PARA GERAR O LINK DO WHATSAPP
// ####################################
function gerarLinkWhatsApp() {
    let mensagem = 'Olá! Gostaria de fazer o seguinte pedido:\n\n';
    let totalPedido = 0;
    
    // 1. Constrói a lista de itens para a mensagem
    carrinho.forEach(item => {
        // Usa `toLocaleString` para formatar o preço com vírgula para moeda
        const precoItemFormatado = (item.preco * item.quantidade).toLocaleString('pt-BR', { minimumFractionDigits: 2 });
        mensagem += `${item.quantidade}x ${item.nome} (R$ ${precoItemFormatado})\n`;
        totalPedido += item.preco * item.quantidade;
    });

    // Formata o total do pedido para a mensagem
    const totalFormatado = totalPedido.toLocaleString('pt-BR', { minimumFractionDigits: 2 });

    // 2. Adiciona o total
    mensagem += `\n*TOTAL: R$ ${totalFormatado}*\n`;
    mensagem += '\nAguardamos a confirmação!\n';

    // 3. Codifica a mensagem para URL
    const mensagemCodificada = encodeURIComponent(mensagem);

    // 4. Cria o link final
    const link = `https://wa.me/${"5511993100592"}?text=${mensagemCodificada}`;
    
    // 5. Redireciona o usuário
    window.open(link, '_blank');
}

// ####################################
// INICIALIZAÇÃO: ESCUTA DE EVENTOS
// ####################################

// Adiciona um listener (ouvinte) para cada botão 'Adicionar ao Carrinho'
itensDoMenu.forEach(card => {
    const botaoAdicionar = card.querySelector('.adicionar-carrinho');
    if (botaoAdicionar) {
        botaoAdicionar.addEventListener('click', adicionarAoCarrinho);
    }
});

// Adiciona o listener ao botão de Finalizar
finalizarBotao.addEventListener('click', gerarLinkWhatsApp);

// Garante que o carrinho inicial seja exibido
atualizarCarrinhoHTML();