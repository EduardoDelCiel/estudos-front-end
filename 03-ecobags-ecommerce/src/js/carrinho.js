// Contador do carrinho, compartilhado entre as páginas.
// A quantidade fica salva no navegador (localStorage), então não zera ao trocar de página.
(function () {
  const CHAVE = "ecobags-carrinho";

  function lerQuantidade() {
    try {
      return parseInt(localStorage.getItem(CHAVE), 10) || 0;
    } catch (erro) {
      return 0; // navegação anônima ou armazenamento bloqueado
    }
  }

  function salvarQuantidade(quantidade) {
    try {
      localStorage.setItem(CHAVE, String(quantidade));
    } catch (erro) {
      // se não der para salvar, o contador funciona só nesta página
    }
  }

  function atualizarContadores(quantidade) {
    document.querySelectorAll(".cart-count").forEach(function (contador) {
      contador.textContent = quantidade;
    });
  }

  let quantidade = lerQuantidade();
  atualizarContadores(quantidade);

  document.querySelectorAll(".btn-add-cart").forEach(function (botao) {
    botao.addEventListener("click", function () {
      quantidade++;
      salvarQuantidade(quantidade);
      atualizarContadores(quantidade);

      // feedback visual rápido no botão
      const textoOriginal = botao.innerHTML;
      botao.innerHTML = '<i class="fas fa-check me-2"></i>Adicionado!';
      botao.disabled = true;
      setTimeout(function () {
        botao.innerHTML = textoOriginal;
        botao.disabled = false;
      }, 1200);
    });
  });
})();
