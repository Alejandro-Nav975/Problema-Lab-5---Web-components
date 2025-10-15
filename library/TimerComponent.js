import { LitElement, html, css } from 'lit';
import './TimerPartComponent.js';

export class TimerComponent extends LitElement {
  static properties = {
    _seconds: { type: Number, state: true },
    _minutes: { type: Number, state: true },
    _hours: { type: Number, state: true },
    _days: { type: Number, state: true },

    format: { type: String },
    start: { type: Number },
    limit: { type: Number },
    reverse: { type: Boolean, reflect: true },
    join: { type: String },
    autostart: { type: Boolean, reflect: true },
    autoreset: { type: Boolean, reflect: true }
  };

  static styles = css`
    :host {
      display: flex;
      justify-content: var(--timer-component-justify-content, center);
      align-items: center;
      font-family: monospace;
    }

    .timer-component_join {
      padding: var(--timer-component-join-padding, 0.3rem);
    }
  `;

  constructor() {
    super();

    this._interval = null;
    this._seconds = 0;
    this._minutes = 0;
    this._hours = 0;
    this._days = 0;

    this.start = 0;
    this.limit = 0;
    this.reverse = false;
    this.format = 'HH:MM:SS';
    this.join = ':';
    this.autostart = false;
    this.autoreset = false;

    this._secondsCount = 0;
  }

  connectedCallback() {
    super.connectedCallback();
    this._secondsCount = Number(this.start) || 0;
    this._setTime();

    this.reverse = this.hasAttribute('reverse');
    this.autostart = this.hasAttribute('autostart');
    this.autoreset = this.hasAttribute('autoreset');

    if (this.autostart) this.startTimer();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._clearInterval();
  }

  render() {
    return html`${this._timerTemplate()}`;
  }

  _setTime() {
    let remaining = this._secondsCount;
    this._days = Math.floor(remaining / 86400);
    remaining %= 86400;
    this._hours = Math.floor(remaining / 3600);
    remaining %= 3600;
    this._minutes = Math.floor(remaining / 60);
    this._seconds = remaining % 60;
  }

  get isFinished() {
    return this.reverse
      ? this._secondsCount <= this.limit
      : this._secondsCount >= this.limit;
  }

  startTimer() {
    if (this._interval) return;

    this._interval = setInterval(() => {
      if (this.isFinished) {
        this._finish();
      } else {
        this._secondsCount += this.reverse ? -1 : 1;
        this._setTime();
        this.requestUpdate();
        if (this.isFinished) this._finish();
      }
    }, 1000);

    this.dispatchEvent(new CustomEvent('playTimer', { bubbles: true, composed: true }));
  }

  pauseTimer() {
    this._clearInterval();
    this.dispatchEvent(new CustomEvent('pauseTimer', { bubbles: true, composed: true }));
  }

  resetTimer() {
    this._clearInterval();
    this._secondsCount = Number(this.start) || 0;
    this._setTime();
    this.requestUpdate();
    this.dispatchEvent(new CustomEvent('resetTimer', { bubbles: true, composed: true }));

    if (this.autostart) this.startTimer();
  }

  _finish() {
    this._clearInterval();
    this.dispatchEvent(new CustomEvent('finishTimer', { bubbles: true, composed: true }));

    if (this.autoreset) {
      this.resetTimer();
    }
  }

  _clearInterval() {
    if (this._interval) {
      clearInterval(this._interval);
      this._interval = null;
    }
  }

  _timerTemplate() {
    const formatArr = this.format.split(':');
    const parts = formatArr.map((part, index) => {
      let value = 0;

      if (part.includes('D')) value = this._days;
      else if (part.includes('H')) value = this._hours;
      else if (part.includes('M')) value = this._minutes;
      else if (part.includes('S')) value = this._seconds;

      return html`
        ${index > 0 ? this._joinTemplate() : ''}
        <time-part-component .value=${value} .format=${part}></time-part-component>
      `;
    });

    return html`${parts}`;
  }

  _joinTemplate() {
    return html`<span class="timer-component_join">${this.join}</span>`;
  }
}

window.customElements.define('timer-component', TimerComponent);
