import '../button/button-icon.js';
import '../button/button-subtle.js';
import '../colors/colors.js';
import { bodyCompactStyles, bodyStandardStyles } from '../typography/styles.js';
import { css, html, LitElement, unsafeCSS } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { getFlag } from '../../helpers/flags.js';
import { LocalizeCoreElement } from '../../helpers/localize-core-element.js';

const removeMaxWidthFlag = getFlag('remove-css-max-width-from-d2l-alert', true);

/**
 * A component for communicating important information relating to the state of the system and the user's work flow.
 * @slot - Default content placed inside of the component
 * @fires d2l-alert-close - Dispatched when the alert's close button is clicked
 * @fires d2l-alert-button-press - Dispatched when the alert's action button is clicked
 */
class Alert extends LocalizeCoreElement(LitElement) {

	static properties = {
		/**
		 * Text that is displayed within the alert's action button. If no text is provided the button is not displayed.
		 * @type {string}
		 */
		buttonText: { type: String, attribute: 'button-text' },

		/**
		 * Gives the alert a close button that will close the alert when clicked
		 * @type {boolean}
		 */
		hasCloseButton: { type: Boolean, attribute: 'has-close-button' },

		/**
		 * Opt out of default padding/whitespace around the alert
		 * @type {boolean}
		 */
		noPadding: { type: Boolean, attribute: 'no-padding', reflect: true },

		/**
		 * The text that is displayed below the main alert message
		 * @type {string}
		 */
		subtext: { type: String },

		/**
		 * Type of the alert being displayed
		 * @type {'default'|'critical'|'success'|'warning'}
		 */
		type: { type: String, reflect: true }
	};
	static styles = [bodyCompactStyles, bodyStandardStyles, css`

		:host {
			animation: 600ms ease drop-in;
			background: var(--d2l-theme-background-color-base);
			border: 1px solid var(--d2l-theme-border-color-standard);
			border-inline-start-width: 0.3rem;
			border-radius: 0.3rem;
			box-sizing: border-box;
			display: flex;
			flex: 1;
			${removeMaxWidthFlag ? unsafeCSS('') : unsafeCSS('max-width: 710px')}; /* remove this line when cleaning up remove-css-max-width-from-d2l-alert */
			position: relative;
			width: 100%;
		}

		:host([hidden]) {
			display: none;
		}

		:host([type="critical"]),
		:host([type="error"]) {
			border-inline-start-color: var(--d2l-theme-status-color-error);
		}
		:host([type="warning"]) {
			border-inline-start-color: var(--d2l-theme-status-color-warning);
		}
		:host([type="default"]),
		:host([type="call-to-action"]) {
			border-inline-start-color: var(--d2l-theme-status-color-default);
		}
		:host([type="success"]) {
			border-inline-start-color: var(--d2l-theme-status-color-success);
		}

		.d2l-alert-text {
			flex: 1;
			padding-block: 0.9rem;
			padding-inline-end: 1.5rem;
			padding-inline-start: 1.2rem;
			position: relative;
		}
		.d2l-alert-text-with-actions {
			padding-inline-end: 0.9rem;
		}

		:host([no-padding]) .d2l-alert-text,
		:host([no-padding]) .d2l-alert-text-with-actions {
			padding-block: 0;
			padding-inline-end: 0;
			padding-inline-start: 0;
		}

		.d2l-alert-subtext {
			margin: 0.5rem 0 0;
		}

		.d2l-alert-action {
			margin-block: 0.6rem;
			margin-inline-end: 0.6rem;
			margin-inline-start: 0;
		}
		:host([no-padding]) .d2l-alert-action {
			margin: 0;
		}

		@media (max-width: 615px) {
			.d2l-alert-text {
				flex: 1;
				position: relative;
			}
			.d2l-alert-action {
				margin: 0.45rem;
			}
		}

		@keyframes drop-in {
			from {
				opacity: 0;
				transform: translate(0, -10px);
			}
			to {
				opacity: 1;
				transform: translate(0, 0);
			}
		}

		@media (prefers-reduced-motion: reduce) {
			:host {
				animation: none;
			}
		}
	`];

	constructor() {
		super();
		this.hasCloseButton = false;
		this.noPadding = false;
		this.type = 'default';
	}

	render() {
		const hasActions = this.buttonText && this.buttonText.length > 0 || this.hasCloseButton;
		const alertTextClasses = {
			'd2l-alert-text': true,
			'd2l-alert-text-with-actions': hasActions,
			'd2l-body-standard': true
		};

		return html`
			<div class="${classMap(alertTextClasses)}">
				<slot></slot>
				${this.subtext ? html`<p class="d2l-body-compact d2l-alert-subtext">${this.subtext}</p>` : null}
			</div>
			${hasActions ? html`
				<div class="d2l-alert-action">
					${this.buttonText && this.buttonText.length > 0 ? html`
						<d2l-button-subtle @click=${this._onButtonClick} text=${this.buttonText}></d2l-button-subtle>` : null}
					${this.hasCloseButton ? html`
						<d2l-button-icon @click=${this.close} icon="tier1:close-default" text="${this.localize('components.alert.close')}"></d2l-button-icon>` : null}
				</div>` : null}
		`;
	}

	close() {
		if (this.dispatchEvent(new CustomEvent('d2l-alert-close', { bubbles: true, composed: true, cancelable: true }))) {
			this.hidden = true;
		}
	}

	_onButtonClick() {
		this.dispatchEvent(new CustomEvent(
			'd2l-alert-button-press', { bubbles: true, composed: true }
		));
	}

}

customElements.define('d2l-alert', Alert);
