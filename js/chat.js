/**
 * chat.js
 * -------
 * Owns the chat log DOM and message rendering. Doesn't know about the
 * brain or voice directly — app.js wires those in via callbacks so each
 * module stays independently testable.
 */

class Chat {
  constructor(logEl) {
    this.logEl = logEl;
  }

  _timestamp() {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  _scrollToEnd() {
    this.logEl.scrollTop = this.logEl.scrollHeight;
  }

  addUserMessage(text) {
    const div = document.createElement('div');
    div.className = 'msg msg--user';
    div.textContent = text;
    this.logEl.appendChild(div);
    this._scrollToEnd();
  }

  showTyping() {
    const div = document.createElement('div');
    div.className = 'typing';
    div.id = 'typingIndicator';
    div.innerHTML = '<span></span><span></span><span></span>';
    this.logEl.appendChild(div);
    this._scrollToEnd();
  }

  hideTyping() {
    const el = document.getElementById('typingIndicator');
    if (el) el.remove();
  }

  /** Renders an AI response with a lightweight typewriter effect.
   * Resolves once the full text has been printed. */
  addAIMessage({ text, title }) {
    return new Promise((resolve) => {
      const div = document.createElement('div');
      div.className = 'msg msg--ai';

      if (title) {
        const titleEl = document.createElement('span');
        titleEl.className = 'msg__title';
        titleEl.textContent = title.toUpperCase();
        div.appendChild(titleEl);
      }

      const body = document.createElement('span');
      div.appendChild(body);

      const meta = document.createElement('span');
      meta.className = 'msg__meta';
      meta.textContent = this._timestamp();

      this.logEl.appendChild(div);
      this._scrollToEnd();

      // Typewriter: print in small chunks rather than char-by-char so
      // long knowledge-base answers don't feel sluggish.
      const chunkSize = 3;
      let i = 0;
      const step = () => {
        body.textContent = text.slice(0, i);
        this._scrollToEnd();
        if (i < text.length) {
          i += chunkSize;
          requestAnimationFrame(() => setTimeout(step, 12));
        } else {
          div.appendChild(meta);
          resolve();
        }
      };
      step();
    });
  }
}

if (typeof module !== 'undefined' && module.exports) module.exports = Chat;
