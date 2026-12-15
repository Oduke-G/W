/* music.js - real audio file, remembers place, keeps playing across pages.
   Browsers block sound until you tap once. After that one tap, we try to keep it playing.
   File: assets/audio/my-audio.mp3 - replace that file with your own audio to change the song. */
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('music-btn');
  const muteBtn = document.getElementById('mute-btn');
  const vol = document.getElementById('vol');
  const volLabel = document.getElementById('vol-label');
  const status = document.getElementById('music-status');
  const titleEl = document.getElementById('music-title');
  if (!btn) return;

  const KEY_PLAYING = 'gift_music_playing';
  const KEY_TIME = 'gift_music_time';
  const KEY_VOL = 'gift_music_volume';
  const KEY_MUTED = 'gift_music_muted';

  const audio = new Audio('assets/audio/my-audio.mp3');
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0.45;

  // Restore saved settings
  try {
    const savedVol = localStorage.getItem(KEY_VOL);
    if (savedVol !== null) {
      audio.volume = Number(savedVol) / 100;
      if (vol) vol.value = savedVol;
      if (volLabel) volLabel.textContent = savedVol + '%';
    }
    const savedMuted = localStorage.getItem(KEY_MUTED);
    if (savedMuted === '1') audio.muted = true;
    if (muteBtn) muteBtn.textContent = audio.muted ? '🔇' : '🔊';
  } catch (e) {}

  function setUI(playing) {
    btn.textContent = playing ? '⏸ PAUSE SOUND' : '▶ PLAY SOUND';
    if (status) status.textContent = !playing ? 'Off' : (audio.muted ? 'Muted' : 'Playing');
    if (titleEl) titleEl.textContent = 'My Audio';
  }

  function saveTime() {
    try {
      if (audio.currentTime > 0 && isFinite(audio.currentTime)) {
        localStorage.setItem(KEY_TIME, String(Math.floor(audio.currentTime)));
      }
    } catch (e) {}
  }

  function playFromSaved() {
    const p = audio.play();
    if (p && p.catch) {
      p.catch(() => {
        // Browser blocked it - user needs one tap. Show clear hint.
        if (status) status.textContent = 'Tap PLAY once';
      });
    }
  }

  // When audio can play, jump back to where it stopped last page
  let restored = false;
  audio.addEventListener('loadedmetadata', () => {
    if (restored) return;
    restored = true;
    try {
      const t = Number(localStorage.getItem(KEY_TIME) || 0);
      if (t > 0 && t < audio.duration - 1) audio.currentTime = t;
    } catch (e) {}
    // If user left it playing, try to continue. Browsers allow this after first tap on the site.
    try {
      if (localStorage.getItem(KEY_PLAYING) === '1') {
        setUI(true);
        playFromSaved();
      } else {
        setUI(false);
      }
    } catch (e) { setUI(false); }
  });

  // If metadata already loaded, run the restore now
  if (audio.readyState >= 1) {
    audio.dispatchEvent(new Event('loadedmetadata'));
  }

  // Save position often, so changing page does not lose it
  audio.addEventListener('timeupdate', saveTime);
  setInterval(saveTime, 1000);
  window.addEventListener('beforeunload', saveTime);
  window.addEventListener('pagehide', saveTime);
  document.addEventListener('visibilitychange', () => { if (document.hidden) saveTime(); });

  btn.addEventListener('click', () => {
    const wantPlay = audio.paused;
    if (wantPlay) {
      try { localStorage.setItem(KEY_PLAYING, '1'); } catch (e) {}
      setUI(true);
      playFromSaved();
    } else {
      audio.pause();
      saveTime();
      try { localStorage.setItem(KEY_PLAYING, '0'); } catch (e) {}
      setUI(false);
    }
  });

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      audio.muted = !audio.muted;
      try { localStorage.setItem(KEY_MUTED, audio.muted ? '1' : '0'); } catch (e) {}
      muteBtn.textContent = audio.muted ? '🔇' : '🔊';
      const wasPlaying = localStorage.getItem(KEY_PLAYING) === '1';
      setUI(wasPlaying && !audio.paused);
    });
  }

  if (vol) {
    vol.addEventListener('input', () => {
      audio.volume = Number(vol.value) / 100;
      if (volLabel) volLabel.textContent = vol.value + '%';
      try { localStorage.setItem(KEY_VOL, String(vol.value)); } catch (e) {}
      if (audio.muted && Number(vol.value) > 0) {
        audio.muted = false;
        if (muteBtn) muteBtn.textContent = '🔊';
        try { localStorage.setItem(KEY_MUTED, '0'); } catch (e) {}
      }
    });
  }

  audio.addEventListener('error', () => {
    if (status) status.textContent = 'Audio file missing';
  });
});
