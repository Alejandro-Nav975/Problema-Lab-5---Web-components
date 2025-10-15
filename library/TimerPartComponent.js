import { LitElement, html, css } from 'lit';

export class TimerPartComponent extends LitElement {
  static properties = {
    value: { type: Number, attribute: true },
    format: { type: String, attribute: true }
  };

  constructor() {
    super();
    this.value = 0;
    this.format = 'SS';
  }

  static styles = css`
    :host {
      display: inline-block;
      color: var(--timer-component-part-color);
      background-color: var(--timer-component-part-background-color);
      padding: var(--timer-component-part-padding);
      box-shadow: var(--timer-component-part-box-shadow);
      border-radius: var(--timer-component-part-border-radius);
      font-family: monospace;
      font-size: 1.5rem;
      text-align: center;
      min-width: 2ch;
    }
  `;

  render() {
    return html`<div>${this._formatTime(this.value)}</div>`;
  }

  _formatTime(value) {
    const time = Number(value) || 0;
    const needsPadding = this.format?.length > 1;
    return needsPadding && time < 10 ? `0${time}` : time;
  }
}

window.customElements.define('time-part-component', TimerPartComponent);

