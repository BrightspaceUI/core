import { css, html, nothing } from 'lit';
import { getFocusRingStyles } from '../../helpers/focus.js';
import { labelStyles } from '../typography/styles.js';
import { LocalizeCoreElement } from '../../helpers/localize-core-element.js';

const maxRecentlyUsed = 27;
const recentlyUsedChangeListeners = new Map();

// note: these methods are exported for testing only
export function addRecentlyUsedChangeListener(key, listener) {
	const listeners = recentlyUsedChangeListeners.get(key) ?? [];
	listeners.push(listener);
	recentlyUsedChangeListeners.set(key, listeners);
}
export function removeRecentlyUsedChangeListener(key, listener) {
	const listeners = recentlyUsedChangeListeners.get(key);
	if (!listeners) return;

	const index = listeners.indexOf(listener);
	if (index === -1) return;

	listeners.splice(index, 1);
	if (listeners.length === 0) recentlyUsedChangeListeners.delete(key);
}
export function notifyRecentlyUsedChangeListeners(key) {
	const listeners = recentlyUsedChangeListeners.get(key);
	if (!listeners) return;
	listeners.forEach(listener => listener());
}

export function getRecentlyUsedFromLocalStorage(key) {
	try {
		const chars = JSON.parse(localStorage.getItem(key));
		return chars || [];
	} catch {
		// return empty array if local storage isn't available or has bad data
		return [];
	}
}
export function addRecentlyUsedToLocalStorage(key, char) {
	const chars = getRecentlyUsedFromLocalStorage(key);

	// remove if existing char so we effectively move it to the beginning
	const existingIndex = chars.indexOf(char);
	if (existingIndex > -1) chars.splice(existingIndex, 1);

	chars.unshift(char); // insert at the beginning

	try {
		localStorage.setItem(key, JSON.stringify(chars.slice(0, maxRecentlyUsed)));
		notifyRecentlyUsedChangeListeners(key);
	} catch {
		// do nothing if storage quota exceeded or using private browsing mode of an old Safari version
		// todo: if QuotaExceededError, log this to our logging framework
	}
}

export const CharacterSelectorMixin = superclass => class extends LocalizeCoreElement(superclass) {

	static properties = {
		_activeFocusables: { state: true },
		_chars: { state: true },
		_recentlyUsedChars: { state: true }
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

	static get characterSelectorStorageKey() {
		throw new Error('CharacterSelectorMixin requires characterSelectorStorageKey');
	}

	connectedCallback() {
		super.connectedCallback();
		addRecentlyUsedChangeListener(this.constructor.characterSelectorStorageKey, this.#handleRecentlyUsedChange);
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		removeRecentlyUsedChangeListener(this.constructor.characterSelectorStorageKey, this.#handleRecentlyUsedChange);
	}

	render() {
		if (!this._chars) return;
		return html`
			<div class="char-groups">
				${Object.keys(this._recentlyUsedChars).length > 0 ? this.#renderCharacterGroup('recentlyUsed', this._recentlyUsedChars) : nothing }
				${this._chars.map(({ key, chars }) => this.#renderCharacterGroup(key, chars))}
			</div>
		`;
	}

	willUpdate(changedProperties) {
		super.willUpdate(changedProperties);
		if (changedProperties.has('_chars') && this._chars) {
			if (!this._activeFocusables) {
				this.characterSelectorResetActiveFocusables();
			}
			this._recentlyUsedChars = this.#getRecentlyUsedCharacters();
		}
	}

	characterSelectorResetActiveFocusables() {
		this._activeFocusables = Object.fromEntries([['recentlyUsed', null], ...this._chars.map(({ key }) => [key, null])]);
		this.requestUpdate();
	}

	characterSelectorResetRecentlyUsedCharacters() {
		try {
			localStorage.removeItem(this.constructor.characterSelectorStorageKey);
			notifyRecentlyUsedChangeListeners(this.constructor.characterSelectorStorageKey);
		} catch {
			// do nothing if storage quota exceeded or using private browsing mode of an old Safari version
		}
	}

	#handleRecentlyUsedChange = () => {
		this._recentlyUsedChars = this.#getRecentlyUsedCharacters();
	};

	#getRecentlyUsedCharacters() {
		if (!this._chars) return {};
		const allChars = Object.assign({}, ...this._chars.map(({ chars }) => chars));
		return Object.fromEntries(getRecentlyUsedFromLocalStorage(this.constructor.characterSelectorStorageKey)
			.filter(char => Object.hasOwn(allChars, char))
			.map(char => [char, allChars[char]])
		);
	}

	#handleCharacterClick(e) {
		const groupKey = e.target.parentNode.dataset.key;
		const char = e.target.dataset.key;
		this._activeFocusables[groupKey] = e.target.dataset.key;
		this.requestUpdate();

		addRecentlyUsedToLocalStorage(this.constructor.characterSelectorStorageKey, char);

		const eventName = this.constructor.characterSelectorClickEventName;

		/** @ignore */
		this.dispatchEvent(new CustomEvent(eventName, { detail: { char } }));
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

	#renderCharacterGroup(key, chars) {
		const id = `char-group-${key}`;
		const activeFocusable = this._activeFocusables[key];

		return html`
			<div class="d2l-label-text" id="${id}">${this.localize(`components.char-selector.${key}`)}</div>
			<div aria-labelledby="${id}" class="char-group" data-key="${key}" @keydown="${this.#handleCharacterKeyDown}" role="group">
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
