// Main page behaviour: misspelling chips, Find and Replace, share/copy/pledge buttons,
// the quiz with streaks, confetti, the certificate flow and Exam Mode.
import { typos, correctNames, SITE_URL } from '../data/site';
import { buildCertHtml } from './certificate.js';

// Hall of Misspellings: chips are rendered at build time; tapping one "self-corrects" it
const chips = [...document.querySelectorAll('#chips .ghost-btn')];
function fixChip(btn) {
  btn.textContent = '✓ Microsoft Intune';
  btn.classList.add('fixed');
}
chips.forEach(btn => btn.addEventListener('click', () => { fixChip(btn); updateFindStatus(); }));

// Hero Find and Replace dialog: "Replace all" fixes every chip that is still wrong
const frStatus = document.getElementById('frStatus');
function updateFindStatus() {
  const left = chips.filter(c => !c.classList.contains('fixed')).length;
  if (frStatus) frStatus.textContent = left ? `${left} matches on this page.` : 'No matches left. Nice.';
}
document.getElementById('replaceAllBtn')?.addEventListener('click', () => {
  const todo = chips.filter(c => !c.classList.contains('fixed'));
  todo.forEach(fixChip);
  if (frStatus) {
    frStatus.textContent = todo.length
      ? `Done. ${todo.length} replacements made in the Hall of Misspellings.`
      : 'No matches left. Nice.';
  }
});

// Share, copy, pledge
const pledgeMsg = document.getElementById('pledgeMsg');
function flash(text) {
  pledgeMsg.textContent = text;
  clearTimeout(flash.t);
  flash.t = setTimeout(() => pledgeMsg.textContent = '', 4000);
}
document.getElementById('shareBtn')?.addEventListener('click', async () => {
  const data = { title: "It's Intune, not Intunes.", text: "It's Intune, not Intunes.", url: SITE_URL };
  if (navigator.share) {
    try { await navigator.share(data); } catch (e) { /* share sheet closed */ }
    return;
  }
  try {
    await navigator.clipboard.writeText(SITE_URL);
    flash('Link copied. Paste it into the Teams chat that needs it.');
  } catch (e) { flash(`Copy this link: ${SITE_URL}`); }
});
document.getElementById('copyBtn')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('Microsoft Intune');
    flash('Copied: Microsoft Intune');
  } catch (e) { flash('Copy failed. The name is: Microsoft Intune'); }
});
document.getElementById('pledgeBtn')?.addEventListener('click', () => {
  flash('Pledge recorded. Your next ticket is one character shorter.');
});

// Confetti helper — loads canvas-confetti on first use instead of on page load
let confettiLoading = null;
function loadConfetti() {
  if (typeof confetti === 'function') return Promise.resolve();
  if (confettiLoading) return confettiLoading;
  confettiLoading = new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js';
    s.onload = () => resolve();
    s.onerror = () => resolve();
    document.head.appendChild(s);
  });
  return confettiLoading;
}
function launchConfetti() {
  loadConfetti().then(() => {
    if (typeof confetti !== 'function') return;
    const duration = 1500;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 20000 };
    function randomInRange(min, max) { return Math.random() * (max - min) + min; }
    (function frame() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return;
      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 } }));
      requestAnimationFrame(frame);
    })();
  });
}

// Streak tracking
let streak = 0;
let streakHasCorrectWord = false;
const streakEl = document.getElementById('quizStreak');
function updateStreakBar(n) { streakEl.textContent = n > 0 ? `Streak: ${n} / 10` : ''; }

// Mini quiz
// The two correct names appear twice so they come up often enough.
const words = [...correctNames, ...correctNames, ...typos];
const quizWordEl = document.getElementById('quizWord');
const feedback = document.getElementById('quizFeedback');
function next() { quizWordEl.textContent = words[Math.floor(Math.random() * words.length)]; feedback.textContent = ''; }

function check(ans) {
  const w = quizWordEl.textContent; // case-sensitive
  const isCorrectWord = correctNames.includes(w);
  const isUserSayingCorrect = (ans === 'correct');
  const correct = (isUserSayingCorrect && isCorrectWord) || (!isUserSayingCorrect && !isCorrectWord);

  feedback.textContent = correct ? '✅ Correct!' : '❌ Nope! Only Intune or Microsoft Intune are valid.';
  feedback.style.color = correct ? 'var(--good)' : 'var(--bad)';

  if (isUserSayingCorrect && isCorrectWord) launchConfetti();

  if (!correct) {
    document.body.classList.add('wrong');
    setTimeout(() => document.body.classList.remove('wrong'), 800);
  }

  if (correct) {
    streak++;
    if (isUserSayingCorrect && isCorrectWord) streakHasCorrectWord = true;
    updateStreakBar(streak);
    if (streak >= 10 && streakHasCorrectWord) {
      streak = 0; streakHasCorrectWord = false; updateStreakBar(0);
      setTimeout(openCertModal, 700);
    }
  } else {
    streak = 0; streakHasCorrectWord = false; updateStreakBar(0);
  }

  setTimeout(next, 900);
}

document.querySelectorAll('.quiz [data-ans]')?.forEach(b => b.addEventListener('click', () => check(b.dataset.ans)));
next();

// Certificate modal
function openCertModal() {
  exitExamMode();
  document.getElementById('certModal').classList.add('open');
  setTimeout(() => document.getElementById('certName').focus(), 80);
  launchConfetti();
}
function closeCertModal() {
  document.getElementById('certModal').classList.remove('open');
}

document.getElementById('closeCertBtn').addEventListener('click', closeCertModal);
document.getElementById('certModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeCertModal(); });

// Quiz "how to play" modal
function openQuizHelpModal() {
  document.getElementById('quizHelpModal').classList.add('open');
}
function closeQuizHelpModal() {
  document.getElementById('quizHelpModal').classList.remove('open');
}
document.getElementById('quizHelpBtn').addEventListener('click', openQuizHelpModal);
document.getElementById('closeQuizHelpBtn').addEventListener('click', closeQuizHelpModal);
document.getElementById('quizHelpModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeQuizHelpModal(); });

// Exam Mode: yanks the quiz into a distraction-free full-screen overlay
const examOverlay = document.getElementById('examOverlay');
const examQuizSlot = document.getElementById('examQuizSlot');
const quizPlayArea = document.getElementById('quizPlayArea');
let quizPlayAreaHome = null;

function enterExamMode() {
  if (examOverlay.classList.contains('open')) return;
  quizPlayAreaHome = { parent: quizPlayArea.parentNode, next: quizPlayArea.nextSibling };
  examQuizSlot.appendChild(quizPlayArea);
  examOverlay.classList.add('open');
  // Fullscreen the whole page (not just the overlay) so confetti and the
  // wrong-answer flash, which live elsewhere in the body, still render on top
  // instead of being hidden behind the browser's fullscreen top layer.
  const el = document.documentElement;
  const req = el.requestFullscreen || el.webkitRequestFullscreen;
  if (req) req.call(el).catch(() => {});
}
function exitExamMode() {
  if (!examOverlay.classList.contains('open')) return;
  examOverlay.classList.remove('open');
  if (quizPlayAreaHome) {
    quizPlayAreaHome.parent.insertBefore(quizPlayArea, quizPlayAreaHome.next);
    quizPlayAreaHome = null;
  }
  if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  else if (document.webkitFullscreenElement) document.webkitExitFullscreen?.();
}
document.getElementById('examModeBtn').addEventListener('click', enterExamMode);
document.getElementById('examExitBtn').addEventListener('click', exitExamMode);
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) exitExamMode(); });

document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCertModal(); closeQuizHelpModal(); exitExamMode(); } });
document.getElementById('certName').addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('downloadCertBtn').click(); });
document.getElementById('downloadCertBtn').addEventListener('click', () => {
  const name = document.getElementById('certName').value.trim() || 'An Anonymous Hero';
  const win = window.open('', '_blank');
  if (!win) { alert('Popups are blocked — please allow popups for this site and try again.'); return; }
  win.document.write(buildCertHtml(name));
  win.document.close();
});
