const player = document.querySelector('.spectrum');
const chart = player.querySelector('svg');
const slider = player.querySelector('input');
const button = player.querySelector('button');
const time = player.querySelector('output');
const ja = document.documentElement.lang === 'ja';

function draw(tag, attrs, text = '') {
  const item = document.createElementNS(chart.namespaceURI, tag);
  for (const [key, value] of Object.entries(attrs)) item.setAttribute(key, value);
  item.textContent = text;
  chart.append(item);
  return item;
}

// The solver grid is log10(p/m_ec) = -0.5 + 6.5 i / N.
// Clip the plotting window, keeping the complete 256-bin series in the data.
const xMin = Math.log10(0.5);
const xCoord = logP => 100 + (logP - xMin) * 780 / (6 - xMin);
const yCoord = logN => 86 + (60 - logN) * 45;
for (let i = 0; i <= 6; i++) {
  const x = xCoord(i);
  draw('line', {x1:x, x2:x, y1:86, y2:446});
  draw('text', {x, y:484}, ['1','10','10²','10³','10⁴','10⁵','10⁶'][i]);
}
['10⁶⁰','10⁵⁸','10⁵⁶','10⁵⁴','10⁵²'].forEach((label, i) => {
  const y = yCoord(60 - 2 * i);
  draw('line', {x1:100, x2:880, y1:y, y2:y});
  draw('text', {x:78, y:y+9, 'text-anchor':'end'}, label);
});
draw('text', {x:100, y:54, 'text-anchor':'start'}, 'p Nₑ(p)');
draw('text', {x:490, y:530}, ja ? '電子の運動量 p / (mₑc)' : 'Electron momentum p / (mₑc)');

const clip = draw('clipPath', {id:'plot-area'});
clip.append(draw('rect', {x:100, y:86, width:780, height:360}));
const paths = electronSpectra.map(row => {
  const points = row.map((value, i) => {
    const x = xCoord(-0.5 + 6.5 * i / row.length);
    // Underflow in the high-momentum tail lies below the visible range.
    const y = yCoord(Math.log10(Math.max(value, Number.MIN_VALUE)));
    return [x, y];
  });
  return draw('polyline', {points:points.join(' '), 'clip-path':'url(#plot-area)'});
});
let timer;
function showFrame() {
  const index = slider.valueAsNumber;
  const label = (index / 10).toFixed(1) + ' Gyr';
  slider.setAttribute('aria-valuetext', label);
  time.value = label;
  paths.forEach((path, i) => path.classList.toggle('current', i === index));
  chart.append(paths[index]);
}
function pause() {
  clearInterval(timer);
  timer = undefined;
  button.textContent = '▶';
  button.setAttribute('aria-label', ja ? '再生' : 'Play');
}
button.onclick = () => {
  if (timer) return pause();
  if (slider.valueAsNumber === paths.length - 1) slider.value = 0;
  showFrame();
  button.textContent = 'Ⅱ';
  button.setAttribute('aria-label', ja ? '一時停止' : 'Pause');
  timer = setInterval(() => {
    slider.stepUp();
    showFrame();
    if (slider.valueAsNumber === paths.length - 1) pause();
  }, 850);
};
slider.oninput = () => { pause(); showFrame(); };
slider.onpointerdown = pause;
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
pause();
showFrame();
player.hidden = false;
player.nextElementSibling.hidden = true;
