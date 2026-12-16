// Mobile navigation
const menuButton = document.getElementById("menu");
const navigation = document.getElementById("nav");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
});

// Close the mobile menu after a section is selected.
navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
    });
});

// Update the copyright year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Switch between the Google Nest product videos.
const googleProjectVideo = document.getElementById("googleProjectVideo");
const videoTabs = document.querySelectorAll(".video-tab");

videoTabs.forEach((button) => {
    button.addEventListener("click", () => {
        const videoId = button.dataset.video;
        const videoTitle = button.dataset.title;

        googleProjectVideo.src = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
        googleProjectVideo.title = videoTitle;

        videoTabs.forEach((tab) => {
            const isSelected = tab === button;
            tab.setAttribute("aria-pressed", String(isSelected));
        });
    });
});
