document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('cookForm');
  const result = document.getElementById('result');
  const retryBtn = document.getElementById('retryBtn');

  const resultEmoji = document.getElementById('resultEmoji');
  const resultStatus = document.getElementById('resultStatus');
  const resultMessage = document.getElementById('resultMessage');

  const gaugeFill = document.getElementById('gaugeFill');
  const gaugeMarker = document.getElementById('gaugeMarker');

  const statProgress = document.getElementById('statProgress');
  const statRemaining = document.getElementById('statRemaining');
  const statPace = document.getElementById('statPace');

  // Funny messages for each verdict
  const messages = {
    chilling: [
      "You're so ahead of schedule, you could teach this exam.",
      "Relax. Sip some tea. The syllabus fears you.",
      "Future you sends their thanks. You're basically golden.",
      "You've got more buffer than a Windows 95 install screen.",
      "This is what 'prepared' looks like. Frame this moment."
    ],
    mild: [
      "A little toasty, but nothing a focused sprint can't fix.",
      "You're simmering, not burning. Turn up the focus a notch.",
      "Some sweat, some hustle, and you'll be golden brown.",
      "It's giving 'I'll be fine if I actually study tonight' energy.",
      "Medium-rare prep. Edible, but let's not push our luck."
    ],
    extreme: [
      "You are not cooked. You are the whole Thanksgiving dinner, forgotten in the oven.",
      "Smoke detectors are going off in the distance. That's you.",
      "At this point, the syllabus is cooking YOU.",
      "Send help. Or coffee. Preferably both, immediately.",
      "This isn't studying anymore, it's a rescue mission."
    ]
  };

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const daysLeft = Math.max(0, Number(document.getElementById('daysLeft').value) || 0);
    const totalChapters = Math.max(1, Number(document.getElementById('totalChapters').value) || 1);
    let doneChapters = Math.max(0, Number(document.getElementById('doneChapters').value) || 0);

    // Clamp completed chapters to total
    if (doneChapters > totalChapters) doneChapters = totalChapters;

    const remaining = totalChapters - doneChapters;
    const progressPercent = Math.round((doneChapters / totalChapters) * 100);

    let cookedPercent;     // 0 = chilling, 100 = fully burnt
    let category;          // 'chilling' | 'mild' | 'extreme'
    let paceText;

    if (remaining === 0) {
      // Everything done
      cookedPercent = 0;
      category = 'chilling';
      paceText = '0 / day';
    } else if (daysLeft <= 0) {
      // No time left and chapters remain
      cookedPercent = 100;
      category = 'extreme';
      paceText = '∞ / day';
    } else {
      const pace = remaining / daysLeft; // chapters per day required

      if (pace <= 1) {
        category = 'chilling';
        cookedPercent = pace * 30; // 0 - 30
      } else if (pace <= 3) {
        category = 'mild';
        cookedPercent = 30 + ((pace - 1) / 2) * 40; // 30 - 70
      } else {
        category = 'extreme';
        cookedPercent = Math.min(100, 70 + (pace - 3) * 10); // 70 - 100
      }

      paceText = `${pace.toFixed(1)} / day`;
    }

    cookedPercent = Math.max(0, Math.min(100, cookedPercent));

    const presets = {
      chilling: { emoji: '😎', label: "You're chilling 😎" },
      mild: { emoji: '🔥', label: 'Mildly cooked 🔥' },
      extreme: { emoji: '💀', label: 'Extremely cooked 💀' }
    };

    // Update text content
    resultEmoji.textContent = presets[category].emoji;
    resultStatus.textContent = presets[category].label;
    resultMessage.textContent = pickRandom(messages[category]);

    // Update gauge
    gaugeFill.style.width = `${cookedPercent}%`;
    gaugeMarker.style.left = `${cookedPercent}%`;
    gaugeMarker.textContent = presets[category].emoji;

    // Update stats
    statProgress.textContent = `${progressPercent}%`;
    statRemaining.textContent = `${remaining}`;
    statPace.textContent = paceText;

    // Update card state classes
    result.classList.remove('hidden', 'chilling', 'mild', 'extreme');
    result.classList.add(category);

    // Scroll into view smoothly
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  retryBtn.addEventListener('click', () => {
    result.classList.add('hidden');
    form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});