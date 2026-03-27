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

// NOVA FUNÇÃO: Mostra ou esconde o campo de troco
function alternarTroco() {
    const opcaoDinheiro = document.querySelector('input[name="forma-pagamento"][value="dinheiro"]').checked;
    const divTroco = document.getElementById('div-troco');

    if (opcaoDinheiro) {
        divTroco.style.display = 'flex'; // Mostra o campo de troco
    } else {
        divTroco.style.display = 'none'; // Esconde o campo de troco
        document.getElementById('valor-troco').value = ''; // Limpa o valor digitado
    }
}

// FUNÇÃO ATUALIZADA: Enviar pedido para o WhatsApp com pagamento
function finalizarPedido() {
    if (carrinho.length === 0) {
        alert("Adicione pelo menos um geladinho ao carrinho antes de finalizar!");
        return;
    }

    // 1. Captura a forma de pagamento escolhida
    const formaPagamento = document.querySelector('input[name="forma-pagamento"]:checked').value;
    let infoPagamento = "";

    // 2. Monta o texto de acordo com a escolha (PIX ou Dinheiro)
    if (formaPagamento === "pix") {
        infoPagamento = "*Forma de Pagamento:* PIX\n*Chave PIX:* 43 98802-7631";
    } else {
        const valorTroco = document.getElementById('valor-troco').value;
        infoPagamento = "*Forma de Pagamento:* Dinheiro\n";

        // Verifica se a pessoa digitou um troco e se ele é maior que o valor da compra
        if (valorTroco && parseFloat(valorTroco) > valorTotal) {
            infoPagamento += `*Precisa de troco para:* R$ ${parseFloat(valorTroco).toFixed(2).replace('.', ',')}`;
        } else {
            infoPagamento += "*Não precisa de troco*";
        }
    }

    // 3. Monta a mensagem completa para o WhatsApp
    let mensagem = "Olá! Gostaria de fazer o seguinte pedido de geladinhos:\n\n";

    carrinho.forEach(item => {
        mensagem += `🍦 ${item.nome} - R$ ${item.preco.toFixed(2).replace('.', ',')}\n`;
    });

    mensagem += `\n*Total do Pedido: R$ ${valorTotal.toFixed(2).replace('.', ',')}*\n\n`;
    mensagem += infoPagamento; // Adiciona as informações de pagamento aqui
    mensagem += "\n\nComo podemos combinar a entrega/retirada?";

    // 4. Cria o link do WhatsApp (Já coloquei o número do seu PIX aqui!)
    const mensagemCodificada = encodeURIComponent(mensagem);
    const numeroWhatsApp = "5543988027631"; // 55 + DDD + Número

    const url = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;
    window.open(url, '_blank');

    // Limpa o carrinho após finalizar
    carrinho = [];
    valorTotal = 0;
    atualizarTelaCarrinho();

    // Reseta o botão para PIX por padrão
    document.querySelector('input[name="forma-pagamento"][value="pix"]').checked = true;
    alternarTroco();
}