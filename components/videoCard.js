export function videoCardTemplate(video) {
  const snippet = video.items.snippet;
  const stats = video.items.statistics || {};
  const thumbnail = snippet.thumbnails?.high?.url || snippet.thumbnails?.medium?.url || snippet.thumbnails?.default?.url || "";
  const viewCount = formatViews(stats.viewCount || 0);
  const videoUrl = `https://www.youtube.com/watch?v=${video.items.id}`;

  return `
    <article class="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl">
      <button type="button" onclick="window.open('${videoUrl}', '_blank')" class="block text-left w-full">
        <img loading="lazy" src="${thumbnail}" alt="${escapeHtml(snippet.title)} thumbnail" class="h-52 w-full object-cover transition duration-300 group-hover:scale-105" />
        <div class="p-4">
          <h2 class="text-sm font-semibold leading-5 text-slate-900 line-clamp-2">${escapeHtml(snippet.title)}</h2>
          <p class="mt-3 text-xs text-slate-500">${escapeHtml(snippet.channelTitle)}</p>
          <p class="mt-2 text-xs text-slate-400">${viewCount} views</p>
        </div>
      </button>
    </article>
  `;
}

export function skeletonCardTemplate() {
  return `
    <div class="animate-pulse overflow-hidden rounded-3xl bg-white shadow-sm">
      <div class="h-52 w-full bg-slate-200"></div>
      <div class="p-4 space-y-3">
        <div class="h-4 w-3/4 rounded-full bg-slate-200"></div>
        <div class="h-4 w-1/2 rounded-full bg-slate-200"></div>
        <div class="h-4 w-1/3 rounded-full bg-slate-200"></div>
      </div>
    </div>
  `;
}

function formatViews(num) {
  const value = Number(num || 0);
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return `${value}`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
