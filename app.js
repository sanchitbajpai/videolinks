import { videoCardTemplate, skeletonCardTemplate } from "./components/videoCard.js";

const API_URL = "https://api.freeapi.app/api/v1/public/youtube/videos";
const container = document.getElementById("video-container");
const statusMessage = document.getElementById("status-message");

async function fetchVideos() {
  showSkeletons(8);

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const videos = data?.data?.data || [];

    if (!videos.length) {
      renderError("No videos were found. Please try again later.");
      return;
    }

    renderVideos(videos);
  } catch (error) {
    renderError("Error fetching videos. Please refresh the page.");
    console.error("Video fetch failed:", error);
  }
}

function showSkeletons(count) {
  statusMessage.classList.add("hidden");
  container.innerHTML = Array.from({ length: count }, () => skeletonCardTemplate()).join("");
}

function renderVideos(videos) {
  statusMessage.classList.add("hidden");
  container.innerHTML = videos.map(videoCardTemplate).join("");
}

function renderError(message) {
  container.innerHTML = "";
  statusMessage.textContent = message;
  statusMessage.classList.remove("hidden");
}

fetchVideos();
