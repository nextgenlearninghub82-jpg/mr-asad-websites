let currentType = '';

// Open Generator Modal
function openGenerator(type) {
  currentType = type;
  const modal = document.getElementById('wishModal');
  const modalTitle = document.getElementById('modalTitle');
  
  if(type === 'birthday') modalTitle.innerText = "🎂 Birthday Wish Generator";
  if(type === 'result') modalTitle.innerText = "🎓 Result Success Generator";
  if(type === 'love') modalTitle.innerText = "💖 Love & Romance Wish Generator";
  if(type === 'custom') modalTitle.innerText = "✨ Special Greeting Generator";

  document.getElementById('outputArea').style.display = 'none';
  modal.style.display = 'flex';
}

// Close Modal
function closeGenerator() {
  document.getElementById('wishModal').style.display = 'none';
}

// Generate Wish Text
function generateWish() {
  const sender = document.getElementById('senderName').value || 'Your Friend';
  const receiver = document.getElementById('receiverName').value || 'Dear';
  const generatedText = document.getElementById('generatedText');
  
  let message = "";

  if(currentType === 'birthday') {
    message = `🎉 Happy Birthday ${receiver}! 🎂 Wishing you a year filled with happiness, success, and endless smiles! Stay blessed. With love from ${sender}. ✨`;
  } else if(currentType === 'result') {
    message = `🎓 Huge Congratulations ${receiver}! 🏆 Hard work always pays off! So proud of your amazing exam performance. Wish you continued success ahead! - From ${sender}`;
  } else if(currentType === 'love') {
    message = `💖 Dear ${receiver}, you make every moment brighter and every day sweeter. Wishing you infinite happiness and lots of love! Always yours, ${sender} 💕`;
  } else if(currentType === 'custom') {
    message = `✨ Sending warm greetings and endless good vibes to my favorite person, ${receiver}! Stay amazing always. Warm wishes from ${sender}. 🌟`;
  }

  generatedText.innerText = message;
  document.getElementById('outputArea').style.display = 'block';
}

// Copy to Clipboard
function copyMessage() {
  const text = document.getElementById('generatedText').innerText;
  navigator.clipboard.writeText(text);
  alert('Wish message copied to clipboard!');
}

// Music Toggle Control
function toggleMusic() {
  const music = document.getElementById('bgMusic');
  const btn = document.getElementById('musicToggle');
  
  if (music.paused) {
    music.play();
    btn.innerText = "⏸ Pause Music";
  } else {
    music.pause();
    btn.innerText = "🎵 Play Music";
  }
}

// 3D Particles Configuration
particlesJS("particles-js", {
  "particles": {
    "number": {
      "value": 80,
      "density": { "enable": true, "value_area": 800 }
    },
    "color": { "value": "#ffffff" },
    "shape": { "type": "circle" },
    "opacity": {
      "value": 0.5,
      "random": true,
      "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false }
    },
    "size": { "value": 5, "random": true },
    "line_linked": {
      "enable": true,
      "distance": 150,
      "color": "#ffffff",
      "opacity": 0.4,
      "width": 1
    },
    "move": {
      "enable": true,
      "speed": 3,
      "direction": "none",
      "random": true,
      "straight": false,
      "out_mode": "out",
      "bounce": false
    }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": { "enable": true, "mode": "repulse" },
      "onclick": { "enable": true, "mode": "push" },
      "resize": true
    },
    "modes": {
      "repulse": { "distance": 100, "duration": 0.4 },
      "push": { "particles_nb": 4 }
    }
  },
  "retina_detect": true
});
