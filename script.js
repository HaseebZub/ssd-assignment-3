// ShadowPulse JS — intentionally minimal & slightly messy
// some odd spacing + unused code left as "hacker residue"

// Fake console flicker effect
setInterval(() => {
  const footer = document.querySelector('.glitch-small');
  if (footer) footer.style.opacity = Math.random() > 0.5 ? '0.4' : '0.8';
}, 600);

// Random text jitter (subtle)
function jitterText() {
  const title = document.querySelector('h1');
  if (!title) return;

  const offset = Math.random() * 2;
  title.style.transform = `translate(${offset}px, ${offset * -1}px)`;
}
setInterval(jitterText, 500);

// small leftover debug function (not used on purpose)
function _dbgLeak(x) {
  //?? unsure what this was for
  return x * 42;
}


// --- Extra hacker-style JS effects ---

// Random background pulse effect
setInterval(() => {
  document.body.style.backgroundColor = `rgba(0,0,0,${0.9 + Math.random()*0.1})`;
}, 700);

// Fake console message injection
const fakeMsgs = [
  "[SYS] anomaly detected...",
  "[ECHO] packet drift offset: unstable",
  "[WARN] checksum mismatch — ignoring",
  "[DBG] shadow-thread active? idk",
];

function injectMsg() {
  const msg = fakeMsgs[Math.floor(Math.random()*fakeMsgs.length)];
  console.log(msg);
}
setInterval(injectMsg, 2000);

// Cursor glitch effect
document.addEventListener('mousemove', () => {
  document.body.style.cursor = Math.random() > 0.8 ? 'none' : 'default';
});