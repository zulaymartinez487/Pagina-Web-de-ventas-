  // Contador del carrito
  let cartCount = 0;

  // Escuchar los botones
  const buttons = document.querySelectorAll('.add-to-cart');
  const cartCountElement = document.querySelector('.cart-count');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      cartCount++;
      cartCountElement.textContent = cartCount;
    });
  });