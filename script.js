const regaloVerde = document.querySelector(".r2");
const modalCarta = document.getElementById("modal-carta");
const btnCerrar = document.getElementById("cerrar-carta");

// Abrir carta al presionar el regalo verde
regaloVerde.addEventListener("click", () => {
  modalCarta.classList.remove("oculto");
  document.body.style.overflow = "hidden";
});

// Función para cerrar
function cerrarCarta() {
  modalCarta.classList.add("oculto");
  document.body.style.overflow = "";
}

btnCerrar.addEventListener("click", cerrarCarta);

// Cerrar al hacer clic fuera de la carta
modalCarta.addEventListener("click", (e) => {
  if (e.target === modalCarta) {
    cerrarCarta();
  }
});

// Cerrar con la tecla Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    cerrarCarta();
  }
});

const regaloRojo = document.querySelector(".r1");
const urlYoutubeMusic = "https://music.youtube.com/watch?v=QgMYdDKVkrw&list=RDAMVMQgMYdDKVkrw";

regaloRojo.addEventListener("click", () => {
  window.open(urlYoutubeMusic, "_blank", "noopener,noreferrer");
});

const regaloBlanco = document.querySelector(".r3");

regaloBlanco.addEventListener("click", () => {
  regaloBlanco.classList.remove("vibrar");
  void regaloBlanco.offsetWidth;
  regaloBlanco.classList.add("vibrar");
});