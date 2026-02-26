// --- Navigation Logic ---
function navigateTo(sectionId) {
const overlay = document.getElementById('slash-overlay');
overlay.style.display = 'block';
overlay.classList.add('active-slash');

setTimeout(() => {
document.querySelectorAll('section').forEach(s => s.style.display = 'none');
document.getElementById(sectionId).style.display = 'flex';

document.querySelectorAll('nav ul li a').forEach(a => a.classList.remove('active'));
document.getElementById('nav-' + sectionId).classList.add('active');

overlay.classList.remove('active-slash');
setTimeout(() => {
    overlay.style.display = 'none';
}, 50);
}, 600);
}

function toggleGallery() {
const gallery = document.getElementById('gallery-grid');
gallery.classList.toggle('active');
}

function openFullscreen(element) {
const img = element.querySelector('img');
const video = element.querySelector('video');
const desc = element.querySelector('.hidden-desc');
const fullImg = document.getElementById('full-img');
const fullVideo = document.getElementById('full-video');

if (video) {
fullVideo.src = video.src;
fullVideo.style.display = 'block';
fullImg.style.display = 'none';
} else {
fullImg.src = img.src;
fullImg.style.display = 'block';
fullVideo.style.display = 'none';
}

document.getElementById('full-desc').textContent = desc.textContent;
document.getElementById('lightbox').style.display = 'flex';
}

function closeFullscreen() {
document.getElementById('lightbox').style.display = 'none';
}

// Close lightbox when clicking outside
document.getElementById('lightbox').addEventListener('click', function(e) {
    if (e.target === this) closeFullscreen();
});