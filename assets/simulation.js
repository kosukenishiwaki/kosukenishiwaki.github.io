const video = document.querySelector("video");
const controls = document.querySelector(".controls");
const toggle = controls.querySelector("button");
const timeline = controls.querySelector("input");
const quantity = controls.querySelector("select");
const caption = document.querySelector("#caption");
const japanese = document.documentElement.lang === "ja";
const descriptions = [
  caption.textContent,
  japanese ? "銀河団のシミュレーション。赤い領域ほどガスが高密度です。" :
    "Galaxy cluster simulation · Red marks the densest gas.",
  japanese ? "銀河団のシミュレーション。黄色はダークマターが集中する領域です。" :
    "Galaxy cluster simulation · Yellow marks concentrations of dark matter."
];

function updateButton() {
  toggle.textContent = video.paused ? "▶" : "Ⅱ";
  toggle.setAttribute("aria-label", video.paused
    ? (japanese ? "再生" : "Play")
    : (japanese ? "一時停止" : "Pause"));
}

function play() {
  video.play().catch(updateButton);
}

video.addEventListener("play", updateButton);
video.addEventListener("pause", updateButton);
video.addEventListener("timeupdate", () => {
  if (video.readyState && !video.seeking && !video.onloadedmetadata) timeline.value = video.currentTime;
});
toggle.onclick = () => video.paused ? play() : video.pause();
timeline.oninput = () => {
  if (video.readyState) {
    video.currentTime = timeline.valueAsNumber;
  } else {
    video.onloadedmetadata = restoreTime;
    video.preload = "auto";
  }
};
function restoreTime() {
  video.onloadedmetadata = null;
  video.currentTime = timeline.valueAsNumber;
}

quantity.onchange = () => {
  const resume = !video.paused;
  video.onloadedmetadata = restoreTime;
  video.removeAttribute("poster");
  video.src = new URL(quantity.value + ".mp4", video.src);
  video.preload = "auto";
  video.load();
  caption.textContent = descriptions[quantity.selectedIndex];
  if (resume) play();
};
controls.hidden = false;
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !navigator.connection?.saveData) {
  play();
}
