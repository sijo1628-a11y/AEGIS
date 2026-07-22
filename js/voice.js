/**
 * voice.js
 * --------
 * Wraps the Web Speech API. STT (SpeechRecognition) is browser-support
 * dependent and, in Chrome, sends audio off-device for processing — so
 * it is NOT available while navigator.onLine is false. TTS
 * (speechSynthesis) works fully offline once voices are loaded.
 *
 * Callbacks (set after construction):
 *   onResult(transcript)   — fired with final recognized text
 *   onListeningChange(bool)
 *   onSpeakingChange(bool)
 *   onUnavailable(reason)  — fired if STT can't start
 */

class VoiceManager {
  constructor() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.recognition = SR ? new SR() : null;
    this.synth = window.speechSynthesis || null;
    this.listening = false;
    this.speechEnabled = true; // TTS on/off toggle
    this.lang = 'en-US';

    this.onResult = null;
    this.onListeningChange = null;
    this.onSpeakingChange = null;
    this.onUnavailable = null;

    if (this.recognition) {
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.maxAlternatives = 1;

      this.recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        if (this.onResult) this.onResult(transcript);
      };
      this.recognition.onerror = () => this._setListening(false);
      this.recognition.onend = () => this._setListening(false);
    }
  }

  get sttSupported() {
    return !!this.recognition;
  }

  get sttAvailable() {
    // Most browsers' STT implementation requires connectivity even
    // though it isn't documented consistently — treat offline as
    // unavailable rather than letting it fail silently mid-listen.
    return this.sttSupported && navigator.onLine;
  }

  setLanguage(lang) {
    // 'en' -> 'en-US', 'ml' -> 'ml-IN'
    this.lang = lang === 'ml' ? 'ml-IN' : 'en-US';
    if (this.recognition) this.recognition.lang = this.lang;
  }

  _setListening(val) {
    this.listening = val;
    if (this.onListeningChange) this.onListeningChange(val);
  }

  startListening() {
    if (!this.sttSupported) {
      if (this.onUnavailable) this.onUnavailable('Voice input isn\u2019t supported in this browser. Try Chrome or Edge, or just type.');
      return;
    }
    if (!navigator.onLine) {
      if (this.onUnavailable) this.onUnavailable('Voice input needs an internet connection in this browser. Text input still works fully offline.');
      return;
    }
    try {
      this.recognition.lang = this.lang;
      this.recognition.start();
      this._setListening(true);
    } catch (e) {
      this._setListening(false);
    }
  }

  stopListening() {
    if (this.recognition && this.listening) this.recognition.stop();
    this._setListening(false);
  }

  toggleListening() {
    this.listening ? this.stopListening() : this.startListening();
  }

  setSpeechEnabled(val) {
    this.speechEnabled = val;
    if (!val && this.synth) this.synth.cancel();
  }

  /** Picks the "best" available voice for the current language:
   * prefers a matching-locale voice, lower pitch read as more
   * assistant-like; falls back to the browser default. */
  _pickVoice() {
    if (!this.synth) return null;
    const voices = this.synth.getVoices();
    if (!voices.length) return null;
    const wantLocale = this.lang.split('-')[0];
    return (
      voices.find(v => v.lang.toLowerCase().startsWith(wantLocale) && /male/i.test(v.name)) ||
      voices.find(v => v.lang.toLowerCase().startsWith(wantLocale)) ||
      voices.find(v => v.lang.toLowerCase().startsWith('en')) ||
      voices[0]
    );
  }

  speak(text) {
    if (!this.synth || !this.speechEnabled || !text) return;
    this.synth.cancel(); // don't stack utterances
    const utter = new SpeechSynthesisUtterance(text);
    const voice = this._pickVoice();
    if (voice) utter.voice = voice;
    utter.rate = 0.98;
    utter.pitch = 0.92;
    utter.onstart = () => { if (this.onSpeakingChange) this.onSpeakingChange(true); };
    utter.onend = () => { if (this.onSpeakingChange) this.onSpeakingChange(false); };
    utter.onerror = () => { if (this.onSpeakingChange) this.onSpeakingChange(false); };
    this.synth.speak(utter);
  }

  stopSpeaking() {
    if (this.synth) this.synth.cancel();
  }
}

if (typeof module !== 'undefined' && module.exports) module.exports = VoiceManager;
