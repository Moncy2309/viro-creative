// To add a video: put sampleN.mp4 (and a sampleN.jpg cover) in the videos folder, then add a line here.
const VIDEOS = [
  { n: 2, title: "Talking-head reel", type: "Clean captions" },
  { n: 4, title: "Creator reel", type: "Captions and motion graphics" },
  { n: 3, title: "Motion graphics reel", type: "Animated text and visuals" },
  { n: 1, title: "Product explainer", type: "Screen recording edit" },
];
const players = [];
VIDEOS.forEach(v => {
  const card = document.createElement("article");
  card.innerHTML = `<video src="videos/sample${v.n}.mp4" poster="videos/sample${v.n}.jpg" controls playsinline preload="none" style="width:100%;aspect-ratio:9/16;background:#17122b;border-radius:8px"></video><h3>${v.title}</h3><p>${v.type}</p>`;
  const p = card.querySelector("video");
  p.addEventListener("play", () => players.forEach(o => o !== p && o.pause()));
  players.push(p);
  document.getElementById("work").append(card);
});
