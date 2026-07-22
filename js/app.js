/**
 * app.js
 * ------
 * Wires HUD + Chat + Voice + Brain + Memory together and binds DOM events.
 */

document.addEventListener('DOMContentLoaded', () => {
  const memory = new Memory();
  const brain = new Brain(memory);
  const voice = new VoiceManager();
  const hud = new HUD(document.getElementById('hudCanvas'), document.getElementById('hudStateLabel'));
  const chat = new Chat(document.getElementById('chatLog'));

  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const micBtn = document.getElementById('micBtn');
  const speakerBtn = document.getElementById('speakerBtn');
  const voiceHint = document.getElementById('voiceHint');
  const netStatus = document.getElementById('netStatus');
  const clockEl = document.getElementById('clock');

  voice.setLanguage(memory.getLanguage());

  // ---------- clock ----------
  const tickClock = () => {
    clockEl.textContent = new Date().toLocaleTimeString([], { hour12: false });
  };
  tickClock();
  setInterval(tickClock, 1000);

  // ---------- network status ----------
  const updateNetStatus = () => {
    const online = navigator.onLine;
    netStatus.dataset.state = online ? 'online' : 'offline';
    netStatus.querySelector('.label').textContent = online ? 'ONLINE' : 'OFFLINE';
  };
  updateNetStatus();
  window.addEventListener('online', updateNetStatus);
  window.addEventListener('offline', updateNetStatus);

  // ---------- send flow ----------
  async function handleUserText(text) {
    if (!text.trim()) return;
    chat.addUserMessage(text);
    hud.setState('thinking');
    chat.showTyping();

    // Small delay so the "thinking" HUD state and typing indicator
    // register as a distinct beat rather than an instant flash.
    await new Promise(r => setTimeout(r, 260));

    const result = brain.respond(text);
    chat.hideTyping();

    voice.setLanguage(memory.getLanguage());
    hud.setState(voice.speechEnabled ? 'speaking' : 'idle');
    await chat.addAIMessage(result);

    if (voice.speechEnabled) {
      voice.speak(result.text);
    } else {
      hud.setState('idle');
    }
  }

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = chatInput.value;
    chatInput.value = '';
    handleUserText(text);
  });

  // ---------- voice output toggle ----------
  speakerBtn.addEventListener('click', () => {
    const enabled = speakerBtn.dataset.on === 'true';
    voice.setSpeechEnabled(!enabled);
    speakerBtn.dataset.on = (!enabled).toString();
  });

  // ---------- voice input ----------
  voice.onListeningChange = (isListening) => {
    micBtn.dataset.active = isListening.toString();
    hud.setState(isListening ? 'listening' : 'idle');
    voiceHint.textContent = isListening ? 'Listening...' : '';
  };
  voice.onResult = (transcript) => {
    chatInput.value = transcript;
    handleUserText(transcript);
  };
  voice.onSpeakingChange = (isSpeaking) => {
    if (isSpeaking) {
      hud.setState('speaking');
    } else if (!voice.listening) {
      hud.setState('idle');
    }
  };
  voice.onUnavailable = (reason) => {
    voiceHint.textContent = reason;
    setTimeout(() => { if (voiceHint.textContent === reason) voiceHint.textContent = ''; }, 5000);
  };

  micBtn.addEventListener('click', () => voice.toggleListening());

  if (!voice.sttSupported) {
    micBtn.dataset.on = 'false';
    micBtn.title = 'Voice input not supported in this browser';
  }

  // ---------- boot ----------
  hud.setState('idle');
  chat.addAIMessage({ text: brain.getGreeting() });
});
