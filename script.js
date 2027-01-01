const pantallaSobre = document.getElementById("pantalla-sobre");
const tarjetaPrincipal = document.getElementById("tarjeta-principal");
const audioFondo = document.getElementById("audio-fondo");
const btnPlay = document.getElementById("btn-play");
const iconoPlay = document.getElementById("icono-play");
const iconoPausa = document.getElementById("icono-pausa");
const estadoAudio = document.getElementById("estado-audio");
const barraProgreso = document.getElementById("barra-progreso");
const progresoRelleno = document.getElementById("progreso-relleno");
const progresoPunto = document.getElementById("progreso-punto");

pantallaSobre.addEventListener("click", () => {
  pantallaSobre.classList.add("oculto");
  tarjetaPrincipal.classList.remove("oculto");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function sincronizarEstadoAudio() {
  const estaSonando = !audioFondo.paused && !audioFondo.ended;
  iconoPlay.classList.toggle("oculto", estaSonando);
  iconoPausa.classList.toggle("oculto", !estaSonando);
  btnPlay.setAttribute("aria-pressed", String(estaSonando));
}

function mostrarErrorAudio(msg) {
  estadoAudio.textContent = msg;
  estadoAudio.classList.remove("oculto");
}

btnPlay.addEventListener("click", () => {
  estadoAudio.classList.add("oculto");

  if (audioFondo.paused) {
    audioFondo.play()
      .then(sincronizarEstadoAudio)
      .catch((err) => {
        console.log("Error de audio:", err);
        mostrarErrorAudio("No se pudo reproducir musica.mp3");
        sincronizarEstadoAudio();
      });
  } else {
    audioFondo.pause();
    sincronizarEstadoAudio();
  }
});

audioFondo.addEventListener("error", () => {
  mostrarErrorAudio("Revisá que musica.mp3 sea un MP3 válido");
});

audioFondo.addEventListener("play", sincronizarEstadoAudio);
audioFondo.addEventListener("pause", sincronizarEstadoAudio);
audioFondo.addEventListener("ended", () => {
  progresoRelleno.style.width = "0%";
  progresoPunto.style.left = "0%";
  sincronizarEstadoAudio();
});

audioFondo.addEventListener("timeupdate", () => {
  if (audioFondo.duration > 0) {
    const porcentaje = Math.min(100, Math.max(0, (audioFondo.currentTime / audioFondo.duration) * 100));
    progresoRelleno.style.width = `${porcentaje}%`;
    progresoPunto.style.left = `${porcentaje}%`;
  }
});

barraProgreso.addEventListener("click", (evento) => {
  if (!audioFondo.duration) return;
  const rect = barraProgreso.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (evento.clientX - rect.left) / rect.width));
  audioFondo.currentTime = ratio * audioFondo.duration;
});

// Cuenta regresiva al 10 de enero de 2027 a las 13:00
const fechaEvento = new Date("2027-01-10T13:00:00").getTime();

function actualizarContador() {
  const ahora = new Date().getTime();
  const diferencia = fechaEvento - ahora;

  if (diferencia <= 0) {
    document.getElementById("dias").textContent = "00";
    document.getElementById("horas").textContent = "00";
    document.getElementById("minutos").textContent = "00";
    document.getElementById("segundos").textContent = "00";
    return;
  }

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

  document.getElementById("dias").textContent = String(dias).padStart(2, "0");
  document.getElementById("horas").textContent = String(horas).padStart(2, "0");
  document.getElementById("minutos").textContent = String(minutos).padStart(2, "0");
  document.getElementById("segundos").textContent = String(segundos).padStart(2, "0");
}

actualizarContador();
setInterval(actualizarContador, 1000);