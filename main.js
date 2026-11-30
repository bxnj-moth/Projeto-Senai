document.addEventListener('DOMContentLoaded', () => {
    // Cria a estrutura do pop-up
    const modal = document.createElement('dialog');
    modal.id = 'modalCompra';
    modal.className = 'modal-compra';
    modal.innerHTML = `
        <h2>Finalizar Pedido</h2>
        <p id="produtoSelecionado" class="produto-destaque"></p>
        <p id="precoSelecionado" class="preco-destaque"></p>
        
        <form id="formCompra">
            <input type="hidden" id="inputProduto" name="produto">
            <input type="hidden" id="inputPreco" name="preco">
            <input type="hidden" id="inputTotal" name="total">
            
            <div class="campo-form">
                <label for="nome">Nome Completo:</label>
                <input type="text" id="nome" name="cliente_nome" placeholder="Seu nome" required>
            </div>
            
            <div class="campo-form">
                <label for="telefone">WhatsApp / Telefone:</label>
                <input type="tel" id="telefone" name="cliente_telefone" placeholder="(00) 00000-0000" required>
            </div>
            
            <div class="campo-form">
                <label for="quantidade">Quantidade:</label>
                <input type="number" id="quantidade" name="quantidade" value="1" min="1" required>
            </div>

            <p id="valorTotal" class="total-destaque" style="font-weight: bold; font-size: 1.2em; margin: 15px 0;"></p>
            
            <div class="botoes-modal">
                <button type="button" id="btnFecharModal" class="btn-cancelar">Cancelar</button>
                <button type="submit" class="card-button">Confirmar Pedido</button>
            </div>
        </form>
    `;
    document.body.appendChild(modal);

    let precoUnitarioNumerico = 0;
    const inputQuantidade = document.getElementById('quantidade');
    const textoValorTotal = document.getElementById('valorTotal');
    const inputTotal = document.getElementById('inputTotal');

    // Função que calcula e atualiza o valor total na tela
    function atualizarTotal() {
        const qtd = parseInt(inputQuantidade.value) || 1;
        const total = precoUnitarioNumerico * qtd;
        
        // Formata o número para moeda brasileira (R$ 0,00)
        const totalFormatado = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        
        textoValorTotal.innerText = `Total a pagar: ${totalFormatado}`;
        inputTotal.value = totalFormatado;
    }

    // Recalcula toda vez que o usuário alterar a quantidade
    inputQuantidade.addEventListener('input', atualizarTotal);

    // Seleciona todos os botões "Comprar Agora" dos cards
    const botoesComprar = document.querySelectorAll('.product-grid .card-button');
    botoesComprar.forEach(botao => {
        botao.addEventListener('click', (evento) => {
            const card = evento.target.closest('.card');
            const nomeProduto = card.querySelector('.card-title').innerText;
            const precoProduto = card.querySelector('.card-price').innerText;

            // Limpa o texto do preço (ex: "R$ 1.250,50" vira 1250.50) para fazer a conta
            precoUnitarioNumerico = parseFloat(
                precoProduto.replace('R$', '').replace(/\./g, '').replace(',', '.').trim()
            ) || 0;

            document.getElementById('produtoSelecionado').innerText = nomeProduto;
            document.getElementById('precoSelecionado').innerText = `Valor unitário: ${precoProduto}`;
            document.getElementById('inputProduto').value = nomeProduto;
            document.getElementById('inputPreco').value = precoProduto;
            
            // Garante que a quantidade comece em 1 e calcula o total inicial
            inputQuantidade.value = 1;
            atualizarTotal();

            modal.showModal();
        });
    });

    // Fecha ao clicar no botão Cancelar
    document.getElementById('btnFecharModal').addEventListener('click', () => {
        modal.close();
    });

    // Fecha ao clicar na área escura fora do pop-up
    modal.addEventListener('click', (evento) => {
        if (evento.target === modal) {
            modal.close();
        }
    });

    // Ação ao clicar em Confirmar Pedido
    document.getElementById('formCompra').addEventListener('submit', (evento) => {
        evento.preventDefault();
        const produto = document.getElementById('inputProduto').value;
        const qtd = inputQuantidade.value;
        const cliente = document.getElementById('nome').value;
        const total = inputTotal.value;

        alert(`Obrigado, ${cliente}! Seu pedido de ${qtd}x ${produto} (Total: ${total}) foi registrado.`);
        modal.close();
        evento.target.reset();
    });
});
