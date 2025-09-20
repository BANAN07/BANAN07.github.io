// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");
var lyricsData = [];

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "No soy nadie para quedarme", time: 20 },
  { text: "Una falta y estás fuera, bebé", time: 21 },
  { text: "No me importa si sueno loco", time: 24 },
  { text: "Pero tú nunca me decepcionas", time: 27 },
  { text: "Es por eso que cuando sale el sol", time: 29 },
  { text: "Me quedo <3", time: 30 },
  { text: "Aún sigo acostado en tu cama", time: 31 },
  { text: "Cantando", time: 32 },
  { text: "Tengo todo este tiempo en mis manos", time: 38 },
  { text: "También podría cancelar nuestros planes", time: 41 },
  { text: "Podría quedarme aquí toda la vida", time: 47 },
  { text: "Así que cierra la puerta y tira la llave", time: 51},
  { text: "No puedo luchar más contra eso", time: 54 },
  { text: "Solo somos tú y yo", time: 57 },
  { text: "Y no hay nada que yo...", time: 58 },
  { text: "No hay nada que yo...", time: 59 },
  { text: "Yo pueda hacer", time: 60 },
  { text: "Estoy atrapado contigo", time:61},
  { text: "Atrapado contigo", time: 64 },
  { text: "Atrapado contigo", time: 65 },
  { text: "Así que adelante, vúelveme loco", time: 66 },
  { text: "Bebé, mueve tu boca", time: 70 },
  { text: "Aún no cambiaría", time: 73 },
  { text: "El estar atrapado contigo", time: 75 },
  { text: "Atrapado contigo", time: 76 },
  { text: "Atrapado contigo", time: 77 },
  { text: "Estoy atrapado contigo", time: 79 },
  { text: "Atrapado contigo", time: 80 },
  { text: "Atrapado contigo, Bebé", time: 81 },
  { text: "No hay ningún lugar donde necesitemos estar", time: 84 },
];

// Animar las letras
function updateLyrics() {
  var time = audio.currentTime;
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 5 // cada línea dura 5s
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    let fadeInDuration = 0.5; // medio segundo para aparecer
    let opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);
    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}
audio.addEventListener("timeupdate", updateLyrics);



//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation = "fadeOut 3s ease-in-out forwards";
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);