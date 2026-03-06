const drumPads = document.querySelectorAll('.drum-pad');
const display = document.getElementById('display');


function playAudio(pad) {
  const audio = pad.querySelector('.clip');
  
  audio.currentTime = 0;
  audio.play();
  
  // Update the display with the pad's ID
  display.innerText = pad.id.replace(/-/g, ' ');
}


drumPads.forEach(pad => {
  pad.addEventListener('click', () => {
    playAudio(pad);
  });
});


document.addEventListener('keydown', (e) => {
  const key = e.key.toUpperCase();
  const audio = document.getElementById(key);
  if (audio) {
    const pad = audio.parentElement;
    playAudio(pad);
    pad.classList.add('active'); 
    setTimeout(() => pad.classList.remove('active'), 100);
  }
});