const stockButton = document.querySelector('.stock button');
const balance = document.getElementById('balance');
const initialBalance = balance.textContent;
const initialAction = stockButton.textContent;
let soldOut = false;

stockButton.addEventListener('click', () => {
  soldOut = !soldOut;
  stockButton.closest('.stock').toggleAttribute('data-empty', soldOut);
  document.getElementById('stock-answer').hidden = !soldOut;
  balance.textContent = soldOut ? '0 sacos · Esgotado' : initialBalance;
  stockButton.textContent = soldOut ? 'Reiniciar simulação' : initialAction;
});
