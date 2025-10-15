import { LitElement, css, html } from 'lit';
import './TimerComponent.js';

export class TimerPlayerComponent extends LitElement {
  static properties = {
    playBtn: { type: Boolean, attribute: 'play-btn' },
    pauseBtn: { type: Boolean, attribute: 'pause-btn' },
    resetBtn: { type: Boolean, attribute: 'reset-btn' },
    endMsg: { type: String, attribute: 'end-msg' },
    enableEvents: { type: Boolean, attribute: 'enable-events' },
    _status: { type: String, state: true }
  };

  constructor() {
    super();
    this.playBtn = false;
    this.pauseBtn = false;
    this.resetBtn = false;
    this.endMsg = '¡Ready!';
    this.enableEvents = false;
    this._status = '';
    this.timer = null;
    this.sound = null;
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('finishTimer', this._handleFinishTimer);
  }

  _handleSlotChange(e) {
    const assigned = e.target.assignedElements();
    this.timer = assigned.find(el => el.tagName?.toLowerCase() === 'timer-component');
    this.sound = assigned.find(el => el.tagName?.toLowerCase() === 'sound-component');
  }

  _handleFinishTimer = (e) => {
    if (!this.enableEvents) e.stopPropagation();
    this._status = this.endMsg; // ✅ muestra el mensaje final
    if (this.sound && typeof this.sound.play === 'function') {
      this.sound.play();
    }
  };

  play = () => {
    this.timer?.startTimer();
    this._status = '';
  };

  pause = () => {
    this.timer?.pauseTimer();
  };

  reset = () => {
    this.timer?.resetTimer();
    this._status = '';
  };

  static styles = css`
    :host {
      display: flex;
      justify-content: center;
      flex-direction: column;
      align-items: center;
      background-color: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.25);
      position: relative;
      width: fit-content;
      min-width: 340px;
    }

    .timer-player-component_status {
      position: absolute;
      top: -2rem;
      left: 50%;
      transform: translateX(-50%);
      color: #d8b485;
      font-size: 1.4rem;
      font-weight: bold;
      text-align: center;
      animation: fadeIn 0.3s ease-in-out;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    .timer-player-component_actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      margin-top: 1rem;
    }

    button {
      cursor: pointer;
      font-weight: bold;
      font-size: 1rem;
      padding: var(--timer-player-component-button-padding, 10px 25px);
      margin: var(--timer-player-component-button-margin, 10px);
      border-radius: var(--timer-player-component-button-border-radius, 6px);
      transition: all 0.2s ease;
    }

    button.timer-player-component_actions--play {
      background-color: #d8b485;
      color: white;
      border: none;
    }

    button.timer-player-component_actions--pause {
      background-color: white;
      color: #d8b485;
      border: 2px solid #d8b485;
    }

    button.timer-player-component_actions--reset {
      background-color: white;
      color: #d8b485;
      border: none;
    }

    button:hover {
      transform: scale(1.03);
    }
  `;

  render() {
  return html`
    <slot @slotchange=${this._handleSlotChange}></slot>

    <div class="timer-player-component_status">
      ${this._status}
    </div>

    <div class="timer-player-component_actions">
      ${this.pauseBtn
        ? html`<button class="timer-player-component_actions--pause" @click=${this.pause}>Pausa</button>`
        : ''}
      ${this.playBtn
        ? html`<button class="timer-player-component_actions--play" @click=${this.play}>Iniciar</button>`
        : ''}
      ${this.resetBtn
        ? html`<button class="timer-player-component_actions--reset" @click=${this.reset}>Reiniciar</button>`
        : ''}
    </div>
  `;
}
}

window.customElements.define('timer-player-component', TimerPlayerComponent);



