// Cursor logic
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { 
  mx = e.clientX; 
  my = e.clientY; 
});

(function loop() {
  cursor.style.left = mx + 'px'; 
  cursor.style.top = my + 'px';
  rx += (mx - rx) * 0.12; 
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px'; 
  ring.style.top = ry + 'px';
  requestAnimationFrame(loop);
})();

// Add hover states for cursor
document.querySelectorAll('a, button, .work-card, .process-item, .skill-item').forEach(el => {
  el.addEventListener('mouseenter', () => { 
    cursor.classList.add('hover'); 
    ring.classList.add('hover'); 
  });
  el.addEventListener('mouseleave', () => { 
    cursor.classList.remove('hover'); 
    ring.classList.remove('hover'); 
  });
});

// Scroll reveal animations using IntersectionObserver
const revealOptions = {
  threshold: 0.08, 
  rootMargin: '0px 0px -40px 0px'
};

const revObs = new IntersectionObserver(entries => {
  entries.forEach(entry => { 
    if(entry.isIntersecting) {
      entry.target.classList.add('visible'); 
    }
  });
}, revealOptions);

// Initialize reveal elements
document.querySelectorAll('.reveal').forEach(el => { 
  el.classList.add('animate'); 
  revObs.observe(el); 
});

// Specific observer for skills bar to animate smoothly when in view
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(entry => { 
    if(entry.isIntersecting) {
      entry.target.classList.add('visible'); 
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-item').forEach(el => {
  skillObs.observe(el);
});

const submitBtn = document.getElementById('submitBtn');
if (submitBtn) {
  submitBtn.addEventListener('click', function(e) {
    e.preventDefault(); 
    const originalText = this.innerHTML;
    this.innerHTML = '메시지 전송 완료 ✓'; 
    this.style.background = '#2aff80';
    this.style.color = '#000';
    
    setTimeout(() => {
      this.innerHTML = originalText;
      this.style.background = 'var(--text)';
      this.style.color = 'var(--bg)';
    }, 3000);
  });
}

// Inline Video Playback Logic
function extractVideoID(url) {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

document.querySelectorAll('.work-card').forEach(card => {
  card.addEventListener('click', e => {
    // If video is already playing inline, skip
    if (card.querySelector('iframe')) return;

    const url = card.getAttribute('href');
    const videoId = extractVideoID(url);
    if (videoId) {
      e.preventDefault();
      
      // Hide the thumbnail, icon, and overlay to make room for the video
      Array.from(card.children).forEach(child => child.style.opacity = '0');
      
      // Create and inject the YouTube iframe directly inside the card
      const iframe = document.createElement('iframe');
      // Adding mute=1 can bypass some browser autoplay restrictions.
      // Use youtube-nocookie.com to avoid strict local file restrictions that trigger Error 153
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1`;
      iframe.style.position = 'absolute';
      iframe.style.top = '0';
      iframe.style.left = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.zIndex = '10';
      iframe.style.border = 'none';
      iframe.setAttribute('allow', 'autoplay; encrypted-media');
      iframe.setAttribute('allowfullscreen', 'true');
      
      card.appendChild(iframe);
      
      // Reset cursor so it's not giant over the playing video
      cursor.classList.remove('hover'); 
      ring.classList.remove('hover');
    }
  });
});
