/**
 * hud.js
 * ------
 * Canvas HUD: three concentric rotating rings, a breathing core, drifting
 * particles, and a waveform arc that activates while listening/speaking.
 * States: 'idle' | 'listening' | 'speaking' | 'thinking'
 */

class HUD {
  constructor(canvas, stateLabelEl) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.stateLabelEl = stateLabelEl;
    this.state = 'idle';
    this.t = 0; // animation clock
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.particles = Array.from({ length: 14 }, () => this._newParticle());

    this._resize();
    window.addEventListener('resize', () => this._resize());

    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  _newParticle() {
    const angle = Math.random() * Math.PI * 2;
    return {
      angle,
      radius: 0.55 + Math.random() * 0.4, // fraction of stage radius
      speed: (Math.random() - 0.5) * 0.0006,
      size: 1 + Math.random() * 1.6,
      alpha: 0.2 + Math.random() * 0.5
    };
  }

  _resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = rect.width * this.dpr;
    this.canvas.height = rect.height * this.dpr;
    this.w = rect.width;
    this.h = rect.height;
  }

  setState(state) {
    if (this.state === state) return;
    this.state = state;
    if (this.stateLabelEl) {
      this.stateLabelEl.textContent = state.toUpperCase();
      this.stateLabelEl.dataset.flicker = 'true';
      setTimeout(() => { this.stateLabelEl.dataset.flicker = 'false'; }, 450);
    }
  }

  _stateColor() {
    switch (this.state) {
      case 'listening': return '#ff6b35';
      case 'speaking':  return '#00d4ff';
      case 'thinking':  return '#7b5cff';
      default:          return '#00a8cc';
    }
  }

  _loop(ts) {
    this.t = ts || 0;
    this._draw();
    requestAnimationFrame(this._loop);
  }

  _draw() {
    const { ctx, w, h, dpr } = this;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2, cy = h / 2;
    const R = Math.min(w, h) / 2 * 0.86;
    const color = this._stateColor();
    const speedMul = this.state === 'idle' ? 0.5 : this.state === 'thinking' ? 1.6 : 1.1;
    const t = this.t * 0.001 * speedMul;

    this._drawParticles(ctx, cx, cy, R, color);
    this._drawRing(ctx, cx, cy, R * 0.98, t * 0.25, 10, color, 0.35, [2, 10]);
    this._drawRing(ctx, cx, cy, R * 0.78, -t * 0.4, 3, color, 0.55, []);
    this._drawRing(ctx, cx, cy, R * 0.58, t * 0.7, 6, color, 0.8, [8, 6]);
    this._drawCore(ctx, cx, cy, R * 0.32, color, t);

    if (this.state === 'listening' || this.state === 'speaking') {
      this._drawWaveform(ctx, cx, cy, R * 1.02, color, t);
    }

    ctx.restore();
  }

  _drawRing(ctx, cx, cy, r, angle, width, color, alpha, dash) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.setLineDash(dash);
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
  }

  _drawCore(ctx, cx, cy, r, color, t) {
    const breathe = 0.85 + Math.sin(t * 2) * 0.15;
    const rad = r * breathe;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    grad.addColorStop(0, color);
    grad.addColorStop(0.5, color + '55');
    grad.addColorStop(1, 'transparent');
    ctx.save();
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawParticles(ctx, cx, cy, R, color) {
    ctx.save();
    for (const p of this.particles) {
      p.angle += p.speed * 16;
      const x = cx + Math.cos(p.angle) * R * p.radius;
      const y = cy + Math.sin(p.angle) * R * p.radius;
      ctx.beginPath();
      ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    }
    ctx.restore();
  }

  _drawWaveform(ctx, cx, cy, r, color, t) {
    const bars = 48;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    for (let i = 0; i < bars; i++) {
      const a = (i / bars) * Math.PI * 2;
      const amp = 4 + Math.abs(Math.sin(t * 6 + i * 0.5)) * 10;
      const x1 = cx + Math.cos(a) * r;
      const y1 = cy + Math.sin(a) * r;
      const x2 = cx + Math.cos(a) * (r + amp);
      const y2 = cy + Math.sin(a) * (r + amp);
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    ctx.restore();
  }
}

if (typeof module !== 'undefined' && module.exports) module.exports = HUD;
