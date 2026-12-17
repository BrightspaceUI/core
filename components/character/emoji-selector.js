import { CharacterSelectorMixin } from './character-selector-mixin.js';
import { LitElement } from 'lit';

let allEmojiDataPromise;
async function getAllEmojiData({ withKeywords = false } = {}) {
	if (!allEmojiDataPromise) {
		allEmojiDataPromise = import('@brightspace-ui/intl/lib/emoji-data/current.js');
	}
	const allEmojiData = (await allEmojiDataPromise).emojiData;
	if (withKeywords) await allEmojiData.setKeywords();
	return [...allEmojiData];
}

/**
 * A component for selecting an emoji.
 * @fires d2l-emoji-selector-click - Dispatched when clicked. The `detail` contains the emoji selected.
 */
class EmojiSelector extends CharacterSelectorMixin(LitElement) {

	constructor() {
		super();
		this.#getCharacterSelectorData().then(chars => this._chars = chars);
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
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		document.removeEventListener('document-emoji-data-change', this.#handleEmojiDataChange);
	}

	#handleEmojiDataChange = async() => {
		if (!this._chars) return;
		this._chars = await this.#getCharacterSelectorData();
	};

	async #getCharacterSelectorData() {
		const allData = await getAllEmojiData();
		const selectorData = [];

		allData.forEach(group => {

			// exclude the component group (skin tone and hair style code points)
			if (group.id === 'component') return;

			const selectorGroup = { key: this.#toCamelCase(group.id), chars: {} };
			group.subgroups.forEach(subgroup => {
				Object.entries(subgroup.items).forEach(([key, char]) => selectorGroup.chars[key] = char);
			});

			selectorData.push(selectorGroup);
		});

		return selectorData;
	}

	#toCamelCase(value) {
		return value.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
	}

}

customElements.define('d2l-emoji-selector', EmojiSelector);
