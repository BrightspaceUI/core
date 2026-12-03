import '../colors/colors.js';
import { css, html, LitElement } from 'lit';
import { emojis } from './emojis.js';
import { getFocusRingStyles } from '../../helpers/focus.js';
import { labelStyles } from '../typography/styles.js';
import { LocalizeCoreElement } from '../../helpers/localize-core-element.js';

/**
 * A component for selecting an emoji.
 */
class EmojiSelector extends LocalizeCoreElement(LitElement) {

	static properties = {
		_activeFocusables: { state: true }
	};

	static styles = [labelStyles, css`
		:host {
			display: inline-block;
		}
		:host([hidden]) {
			display: none;
		}

		.emoji-group {
			display: flex;
			flex-wrap: wrap;
			gap: 0.2rem;
			margin-block: 0.6rem;
			margin-inline: 0;
			padding: 0;
		}
		.emoji {
			--d2l-focus-ring-offset: 0;
			align-items: center;
			background-color: transparent;
			border: none;
			border-radius: 0.3rem;
			box-sizing: border-box;
			display: flex;
			font-family: inherit;
			font-size: 0.95rem;
			height: 1.7rem;
			justify-content: center;
			line-height: 0;
			padding: 0;
			width: 1.7rem;
		}
		.emoji:hover {
			cursor: pointer;
		}
		${getFocusRingStyles('.emoji')}
	`];

	constructor() {
		super();
		this._activeFocusables = Object.fromEntries(Object.keys(emojis).map(groupKey => [groupKey, null]));
	}

	render() {
		return html`
			<div class="emoji-groups">
				${Object.entries(emojis).map(([groupKey, emojis]) => this.#renderGroup(groupKey, emojis))}
			</div>
		`;
	}

	#handleEmojiClick(e) {
		const groupKey = e.target.parentNode.dataset.key;
		this._activeFocusables[groupKey] = e.target.dataset.key;
		this.requestUpdate();

		/** Dispatched with the emoji when clicked */
		this.dispatchEvent(new CustomEvent(
			'd2l-emoji-selector-click', {
				detail: { emoji: e.target.dataset.key }
			}
		));
	}

	async #handleEmojiKeyDown(e) {

		if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;

		const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
		const groupElem = e.target.parentNode;

		const focusables = [...groupElem.querySelectorAll('.emoji')];
		const index = focusables.findIndex(item => item === e.target);

		let focusable;
		if (isRtl && e.key === 'ArrowLeft') {
			if (index === focusables.length - 1) focusable = focusables[0];
			else focusable = focusables[index + 1];
		} else if (isRtl && e.key === 'ArrowRight') {
			if (index === 0) focusable = focusables[focusables.length - 1];
			else focusable = focusables[index - 1];
		} else if (e.key === 'ArrowLeft') {
			if (index === 0) focusable = focusables[focusables.length - 1];
			else focusable = focusables[index - 1];
		} else if (e.key === 'ArrowRight') {
			if (index === focusables.length - 1) focusable = focusables[0];
			else focusable = focusables[index + 1];
		} else if (e.key === 'Home') {
			focusable = focusables[0];
		} else if (e.key === 'End') {
			focusable = focusables[focusables.length - 1];
		}

		// prevent default so page doesn't scroll when hitting HOME/END
		e.preventDefault();

		this._activeFocusables[groupElem.dataset.key] = focusable.dataset.key;
		this.requestUpdate();
		await focusable.updateComplete;
		requestAnimationFrame(() => focusable.focus());
	}

	#renderGroup(groupKey, emojis) {
		const id = `eg-${groupKey}`;
		const activeFocusable = this._activeFocusables[groupKey];
		return html`
			<div class="d2l-label-text" id="${id}">${this.localize(`components.emoji-selector.${groupKey}`)}</div>
			<div aria-labelledby="${id}" class="emoji-group" data-key="${groupKey}" @keydown="${this.#handleEmojiKeyDown}" role="group">
				${Object.entries(emojis).map(([emoji, props], index) => {
					return html`<button
						class="emoji"
						@click="${this.#handleEmojiClick}"
						data-key="${emoji}"
						tabindex="${activeFocusable === emoji || (!activeFocusable && index === 0) ? 0 : -1}"
						title="${props.desc}"
						type="button">
						${emoji}
					</button>`;
				})}
			</div>
		`;
	}

}

customElements.define('d2l-emoji-selector', EmojiSelector);
