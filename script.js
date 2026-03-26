// Array para armazenar os itens escolhidos
let carrinho = [];
let valorTotal = 0;

// Função para adicionar itens ao carrinho
function adicionarAoCarrinho(nomeProduto, precoProduto) {
    carrinho.push({
        nome: nomeProduto,
        preco: precoProduto
    });

    valorTotal += precoProduto;
    atualizarTelaCarrinho();
}

// NOVA FUNÇÃO: Remover item específico pelo seu índice na lista
function removerDoCarrinho(index) {
    // 1. Subtrai o valor do produto que está sendo removido
    valorTotal -= carrinho[index].preco;

    // 2. Remove 1 item do array 'carrinho' na posição 'index'
    carrinho.splice(index, 1);

    // 3. Atualiza a tela para refletir a exclusão
    atualizarTelaCarrinho();
}

// Função para atualizar o visual do carrinho no HTML
function atualizarTelaCarrinho() {
    const listaCarrinho = document.getElementById('lista-carrinho');
    const displayTotal = document.getElementById('valor-total');

    // Limpa a lista atual
    listaCarrinho.innerHTML = '';

    if (carrinho.length === 0) {
        listaCarrinho.innerHTML = '<li class="carrinho-vazio">Seu carrinho está vazio.</li>';
    } else {
        // O 'index' nos ajuda a saber exatamente qual item apagar
        carrinho.forEach((item, index) => {
            const li = document.createElement('li');

            // Aqui montamos o HTML de cada item com o botão de excluir
            li.innerHTML = `
                <div class="info-item">
                    <span>${item.nome}</span>
                    <strong>R$ ${item.preco.toFixed(2).replace('.', ',')}</strong>
                </div>
                <button class="btn-remover" onclick="removerDoCarrinho(${index})">❌</button>
            `;
            listaCarrinho.appendChild(li);
        });
    }

    // Evita que o total fique negativo por problemas de arredondamento do JavaScript
    if (valorTotal < 0) valorTotal = 0;

    // Atualiza o texto do valor total
    displayTotal.textContent = `R$ ${valorTotal.toFixed(2).replace('.', ',')}`;
}

// Função para enviar o pedido direto para o WhatsApp
function finalizarPedido() {
    if (carrinho.length === 0) {
        alert("Adicione pelo menos um geladinho ao carrinho antes de finalizar!");
        return;
    }

    // 1. Monta a mensagem bem bonita com os emojis
    let mensagem = "Olá! Gostaria de fazer o seguinte pedido de geladinhos:\n\n";

    carrinho.forEach(item => {
        mensagem += `🍦 ${item.nome} - R$ ${item.preco.toFixed(2).replace('.', ',')}\n`;
    });

    // O asterisco (*) no WhatsApp deixa o texto em negrito
    mensagem += `\n*Total do Pedido: R$ ${valorTotal.toFixed(2).replace('.', ',')}*`;
    mensagem += "\n\nComo podemos combinar a entrega/retirada e o pagamento?";

    // 2. Transforma o texto em um formato que a internet entende (URL)
    const mensagemCodificada = encodeURIComponent(mensagem);

    // 3. IMPORTANTE: Coloque o seu número de WhatsApp aqui!
    // Formato: 55 (Brasil) + DDD + Número. Tudo sem espaço ou traços.
    // Exemplo: 5511999999999
    const numeroWhatsApp = "5543988027631";

    // 4. Cria o link oficial do WhatsApp e abre em uma nova aba
    const url = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;
    window.open(url, '_blank');

    // Limpa o carrinho após finalizar
    carrinho = [];
    valorTotal = 0;
    atualizarTelaCarrinho();
}
