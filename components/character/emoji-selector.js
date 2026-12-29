import { CharacterSelectorMixin } from './character-selector-mixin.js';
import { LitElement } from 'lit';

let allKeywordsPromise;
async function getAllData({ withKeywords = false } = {}) {
	const allData = (await import('@brightspace-ui/intl/lib/emoji-data/current.js')).emojiData;

	if (withKeywords && ! allKeywordsPromise) {
		allKeywordsPromise = allData.setKeywords();
		await allKeywordsPromise;
	}
	return [...allData];
}

function toCamelCase(value) {
	return value.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
}

let keywordsPromise;
let dataPromise;

document.addEventListener('document-emoji-data-change', () => {
	// invalidate the cache when emoji data changes after the initial load (ex. locale change)
	dataPromise = null;
	keywordsPromise = null;
});

function getData({ withKeywords = false } = {}) {

	if (!dataPromise || (withKeywords && !keywordsPromise)) {
		const promise = getAllData({ withKeywords }).then(allData => {

			// this check catches invalidation before processing
			if (promise !== dataPromise) return getData({ withKeywords });

			const data = [];

			allData.forEach(allDataGroup => {
				// exclude the component group (skin tone and hair style code points)
				if (allDataGroup.id === 'component') return;

				const group = { key: toCamelCase(allDataGroup.id), chars: {} };
				allDataGroup.subgroups.forEach(subgroup => {
					Object.entries(subgroup.items).forEach(([key, char]) => group.chars[key] = char);
				});
				data.push(group);
			});

			return data;
		});
		dataPromise = promise;
		if (withKeywords) keywordsPromise = promise;
	}

	return dataPromise;
}

/**
 * A component for selecting an emoji.
 * @fires d2l-emoji-selector-click - Dispatched when clicked. The `detail` contains the emoji selected.
 */
class EmojiSelector extends CharacterSelectorMixin(LitElement) {

	constructor() {
		super();
		this.#updateChars();
	}

	static get characterSelectorClickEventName() {
		return 'd2l-emoji-selector-click';
	}

	static get characterSelectorStorageKey() {
		return 'd2l-emoji-selector';
	}

	connectedCallback() {
		super.connectedCallback();
		document.addEventListener('document-emoji-data-change', this.#handleEmojiDataChange);

		// only refresh if previously disconnected (possibly missed event)
		if (this.#wasDisconnected) {
			this.#wasDisconnected = false;
			this.#updateChars();
		}
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		document.removeEventListener('document-emoji-data-change', this.#handleEmojiDataChange);
		this.#wasDisconnected = true;
	}

	#wasDisconnected = false;

	#handleEmojiDataChange = async() => {
		// only refresh if we've already initialized
		if (!this._chars) return;

		this.#updateChars();
	};

	#updateChars = async() => {
		this._chars = await getData();
	};

	async _loadKeywords() {
		this._chars = await getData({ withKeywords: true });
	}

}

customElements.define('d2l-emoji-selector', EmojiSelector);
