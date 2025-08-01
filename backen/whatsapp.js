document.addEventListener("DOMContentLoaded", function () {
  const numero = "573003281638"; // Incluye el código del país (57 para Colombia)
  const mensaje = "Hola, quiero más información sobre sus productos.";
  const enlace = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
  document.getElementById("whatsappBtn").href = enlace;
});