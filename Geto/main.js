console.log("Le fichier main.js est bien chargé !");
// Confetti
function launchConfetti() {
  confetti({ particleCount: 120, spread: 100, origin: { y: 0.7 } });
}

// Dynamic sparkles
function createSparkles() {
  for(let i=0; i<20; i++){
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.top = Math.random()*100 + '%';
    sparkle.style.left = Math.random()*100 + '%';
    sparkle.style.animationDelay = Math.random()*3 + 's';
    document.body.appendChild(sparkle);
  }
}

// Navigation
function goToMenu() {
  window.location.href = "menu.html";
}

// Initialize on page load
window.onload = () => {
  setTimeout(launchConfetti, 800);
  createSparkles();
}
function openEnvelope() {
  document.querySelector('.envelope').classList.add('open');
}
