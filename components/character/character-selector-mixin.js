import { css, html } from 'lit';
import { getFocusRingStyles } from '../../helpers/focus.js';
import { labelStyles } from '../typography/styles.js';
import { LocalizeCoreElement } from '../../helpers/localize-core-element.js';

export const CharacterSelectorMixin = superclass => class extends LocalizeCoreElement(superclass) {

	static properties = {
		_activeFocusables: { state: true }
	};

	static styles = [labelStyles, css`
		:host {
			display: block;
		}
		:host([hidden]) {
			display: none;
		}

		.char-groups {
			display: flex;
			flex-direction: column;
			gap: 0.6rem;
		}
		.char-group {
			display: flex;
			flex-wrap: wrap;
			gap: 0.2rem;
		}
		.char {
			--d2l-focus-ring-offset: 0;
			background-color: transparent;
			border: none;
			border-radius: 0.3rem;
			box-sizing: border-box;
			font-family: inherit;
			font-size: 0.95rem;
			height: 1.7rem;
			line-height: 0;
			padding: 0;
			width: 1.7rem;
		}
		.char:hover {
			cursor: pointer;
		}
		${getFocusRingStyles('.char')}
	`];

	static get characterSelectorClickEventName() {
		throw new Error('CharacterSelectorMixin requires characterSelectorClickEventName');
	}

	characterSelectorResetActiveFocusables() {
		Object.keys(this._activeFocusables).forEach(groupKey => this._activeFocusables[groupKey] = null);
		this.requestUpdate();
	}

	_characterSelectorRender(chars) {
		this._activeFocusables ??= Object.fromEntries(Object.keys(chars).map(groupKey => [groupKey, null]));
		return html`
			<div class="char-groups">
				${Object.entries(chars).map(([groupKey, chars]) => this.#renderCharacterGroup(groupKey, chars))}
			</div>
		`;
	}

	#handleCharacterClick(e) {
		const groupKey = e.target.parentNode.dataset.key;
		this._activeFocusables[groupKey] = e.target.dataset.key;
		this.requestUpdate();

		const eventName = this.constructor.characterSelectorClickEventName;
		if (!eventName) return;

		/** @ignore */
		this.dispatchEvent(new CustomEvent(eventName, { detail: { char: e.target.dataset.key } }));
	}

	async #handleCharacterKeyDown(e) {

		if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;

		const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
		const groupElem = e.target.parentNode;

		const focusables = [...groupElem.querySelectorAll('.char')];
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

	#renderCharacterGroup(groupKey, chars) {
		const id = `char-group-${groupKey}`;
		const activeFocusable = this._activeFocusables[groupKey];
		return html`
			<div class="d2l-label-text" id="${id}">${this.localize(`components.char-selector.${groupKey}`)}</div>
			<div aria-labelledby="${id}" class="char-group" data-key="${groupKey}" @keydown="${this.#handleCharacterKeyDown}" role="group">
				${Object.entries(chars).map(([char, props], index) => {
					return html`<button
						class="char"
						@click="${this.#handleCharacterClick}"
						data-key="${char}"
						tabindex="${activeFocusable === char || (!activeFocusable && index === 0) ? 0 : -1}"
						title="${props.desc}"
						type="button">
						${char}
					</button>`;
				})}
			</div>
		`;
	}

};
