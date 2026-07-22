/**
 * memory.js
 * ---------
 * Thin wrapper over localStorage for cross-session recall (name,
 * language preference) and sessionStorage for this-tab-only facts.
 * Fails soft if storage is unavailable (private browsing, etc).
 */

class Memory {
  constructor(storageKey = 'aegis_memory') {
    this.storageKey = storageKey;
    this.data = this._load();
  }

  _load() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : { name: null, language: 'en', facts: {} };
    } catch (e) {
      return { name: null, language: 'en', facts: {} };
    }
  }

  _save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.data));
    } catch (e) {
      /* storage unavailable — memory just won't persist across reloads */
    }
  }

  getName() {
    return this.data.name;
  }

  setName(name) {
    this.data.name = name;
    this._save();
  }

  getLanguage() {
    return this.data.language || 'en';
  }

  setLanguage(lang) {
    this.data.language = lang;
    this._save();
  }

  remember(key, value) {
    this.data.facts[key] = value;
    this._save();
  }

  recall(key) {
    return this.data.facts[key];
  }

  clear() {
    this.data = { name: null, language: 'en', facts: {} };
    this._save();
  }
}

if (typeof module !== 'undefined' && module.exports) module.exports = Memory;
