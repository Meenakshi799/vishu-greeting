const doorWrapper = document.getElementById('doorWrapper');
const video = document.getElementById('vishuVideo');
const scene = document.querySelector('.door-scene');

doorWrapper.addEventListener('click', () => {
    // Open the doors
    scene.classList.add('open');
    
    // Play the video with a smooth fade-in delay
    setTimeout(() => {
        video.play().catch(error => {
            console.log("Auto-play prevented (expected on some browsers):", error);
        });
    }, 1200); 
});

// Added: Click the video content area to toggle pause/play
document.querySelector('.video-wrapper').addEventListener('click', () => {
    if (!scene.classList.contains('open')) return; // Ignore clicks before door opens

    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
});