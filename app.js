const nextBtn = document.querySelector('.next-btn');
const video = document.querySelector('.hero-video');

const videoList = [
    'videos/hero-1.mp4',
    'videos/hero-2.mp4',
    'videos/hero-3.mp4',
    'videos/hero-4.mp4'
];

let currentVideoIndex = 0;
nextBtn.addEventListener('click', () => {
  currentVideoIndex++;
  video.src = videoList[currentVideoIndex];
    if (currentVideoIndex === videoList.length - 1) {
        currentVideoIndex = -1;
    }
})