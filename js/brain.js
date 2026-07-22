/**
 * brain.js
 * --------
 * Turns raw input text into a response. Pipeline, in order:
 *   1. Name capture ("my name is X")
 *   2. Safety deflection (identity.js safetyDeflect patterns)
 *   3. Small talk / identity Q&A (identity.js qa + greetings/thanks)
 *   4. Keyword search across all topic knowledge-base modules
 *   5. Fallback message
 *
 * Language detection is a lightweight heuristic (see detectLanguage)
 * used only to decide which greeting variant / voice hint to use —
 * the topic knowledge base itself stays in English until translated.
 */

class Brain {
  constructor(memory) {
    this.memory = memory;
    this.topics = [
      ...(typeof CYBERSECURITY_KB !== 'undefined' ? CYBERSECURITY_KB : []),
      ...(typeof NETWORKING_KB !== 'undefined' ? NETWORKING_KB : []),
      ...(typeof COMMANDS_KB !== 'undefined' ? COMMANDS_KB : []),
      ...(typeof PROGRAMMING_KB !== 'undefined' ? PROGRAMMING_KB : [])
    ];
    this.identity = typeof IDENTITY !== 'undefined' ? IDENTITY : null;
  }

  /** Rough language hint: 'ml' if Malayalam script or common
   * Manglish (transliterated Malayalam) words are present, else 'en'. */
  detectLanguage(text) {
    if (/[\u0D00-\u0D7F]/.test(text)) return 'ml';
    const manglish = ['sugamano', 'enthada', 'enthaanu', 'aanu', 'ariyilla', 'sheriyaanu', 'evideya'];
    const lower = text.toLowerCase();
    if (manglish.some(w => lower.includes(w))) return 'ml';
    return 'en';
  }

  getGreeting() {
    const lang = this.memory ? this.memory.getLanguage() : 'en';
    const pool = (this.identity && this.identity.greetings[lang]) || this.identity.greetings.en;
    const base = pool[Math.floor(Math.random() * pool.length)];
    const name = this.memory && this.memory.getName();
    return name ? `${base.replace(/[.!]$/, '')}, ${name}.` : base;
  }

  _pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  _matchQA(lower) {
    if (!this.identity) return null;
    for (const entry of this.identity.qa) {
      if (entry.patterns.some(p => lower.includes(p))) return entry.response;
    }
    return null;
  }

  _matchSafety(lower) {
    if (!this.identity || !this.identity.safetyDeflect) return null;
    const { patterns, response } = this.identity.safetyDeflect;
    return patterns.some(p => lower.includes(p)) ? response : null;
  }

  /** Scores every topic by how many of its keywords appear in the input;
   * returns the best match above a minimal relevance bar, else null. */
  _searchTopics(lower) {
    let best = null;
    let bestScore = 0;
    for (const topic of this.topics) {
      let score = 0;
      for (const kw of topic.keywords) {
        if (lower.includes(kw)) score += kw.split(' ').length; // multi-word keywords score higher
      }
      if (score > bestScore) {
        bestScore = score;
        best = topic;
      }
    }
    return bestScore > 0 ? best : null;
  }

  _tryCaptureName(text, lower) {
    const m = lower.match(/\bmy name is ([a-z][a-z '-]{0,30})/i) || text.match(/\bmy name is ([A-Za-z][A-Za-z '-]{0,30})/);
    if (m && this.memory) {
      const name = m[1].trim().split(/\s+/)[0];
      const capitalized = name.charAt(0).toUpperCase() + name.slice(1);
      this.memory.setName(capitalized);
      return `Got it, I'll remember you as ${capitalized}.`;
    }
    return null;
  }

  /** Main entry point: returns { text, title? } */
  respond(rawText) {
    const text = (rawText || '').trim();
    if (!text) return { text: "I didn't catch that." };
    const lower = text.toLowerCase();

    const lang = this.detectLanguage(text);
    if (this.memory && lang === 'ml') this.memory.setLanguage('ml');

    const nameCapture = this._tryCaptureName(text, lower);
    if (nameCapture) return { text: nameCapture };

    if (/^(hi|hello|hey|yo|good morning|good evening)\b/.test(lower)) {
      return { text: this.getGreeting() };
    }
    if (/^(bye|goodbye|see ya|catch you later)\b/.test(lower)) {
      return { text: this._pickRandom(this.identity.farewells) };
    }
    if (/\b(thanks|thank you|thx)\b/.test(lower)) {
      return { text: this._pickRandom(this.identity.thanks) };
    }
    if (/\b(what'?s my name|do you know my name|who am i)\b/.test(lower)) {
      const name = this.memory && this.memory.getName();
      return { text: name ? `You're ${name}.` : "You haven't told me your name yet." };
    }

    const safety = this._matchSafety(lower);
    if (safety) return { text: safety };

    const qa = this._matchQA(lower);
    if (qa) return { text: qa };

    const topic = this._searchTopics(lower);
    if (topic) {
      let body = topic.content;
      if (topic.examples && topic.examples.length) {
        body += '\n\n' + topic.examples.map(e => `\u2022 ${e}`).join('\n');
      }
      return { text: body, title: topic.title };
    }

    return { text: this._pickRandom(this.identity.fallback) };
  }
}

if (typeof module !== 'undefined' && module.exports) module.exports = Brain;
