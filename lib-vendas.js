let vendas = [];
let proximoId = 1;

function cadastrar() {
    let nomeVendedor = document.getElementById("nomeVendedor").value
    let valorVenda = parseFloat(document.getElementById("valorVenda").value)

    if (nomeVendedor && !isNaN(valorVenda) && valorVenda > 0) {
        let desconto = 0.1
        let valorComDesconto = valorVenda*(1-desconto)

        let venda = {
            id: proximoId++,
            nomeVendedor: nomeVendedor,
            valorVenda: valorVenda,
            desconto: desconto,
            valorComDesconto: valorComDesconto.toFixed(2), // 2 casas decimais
            data: new Date().toLocaleString("pt-BR")
        }

        vendas.push(venda)
        document.getElementById("formVenda").reset() // limpa os campos de input
        exibirVendas()

    } else {
        alert("Insira todos os campos")
    }

}

function exibirVendas() {
    let corpoTabela = document.getElementById("corpoTabela");
    corpoTabela.innerHTML = ""; // Limpa o conteúdo atual da tabela

    for (let venda of vendas) {
        let novaLinha = corpoTabela.insertRow(); // Cria uma nova linha na tabela

        // Insere as células na linha
        let idCell = novaLinha.insertCell();
        let nomeVendedorCell = novaLinha.insertCell();
        let valorVendaCell = novaLinha.insertCell();
        let descontoCell = novaLinha.insertCell();
        let valorComDescontoCell = novaLinha.insertCell();
        let dataCell = novaLinha.insertCell();
        let acoesCell = novaLinha.insertCell();
       

        // Define o conteúdo das células
        idCell.textContent = venda.id;
        nomeVendedorCell.textContent = venda.nomeVendedor;
        valorVendaCell.textContent = "R$" + venda.valorVenda.toFixed(2);
        descontoCell.textContent = "R$ " + (venda.valorVenda - venda.valorComDesconto).toFixed(2);
        valorComDescontoCell.textContent = "R$" + venda.valorComDesconto;
        dataCell.textContent = venda.data;

        let btnRemover = document.createElement("button");
        btnRemover.textContent = "Remover";
        btnRemover.className = "btn-remover";
        btnRemover.onclick = function() {
        vendas = vendas.filter(v => v.id !== venda.id);
        exibirVendas();
};
acoesCell.appendChild(btnRemover);
    }
}


