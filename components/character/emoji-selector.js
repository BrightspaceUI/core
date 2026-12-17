import { CharacterSelectorMixin } from './character-selector-mixin.js';
import { emojis } from './emojis.js';
import { LitElement } from 'lit';

/**
 * A component for selecting an emoji.
 * @fires d2l-emoji-selector-click - Dispatched when clicked. The `detail` contains the emoji selected.
 */
class EmojiSelector extends CharacterSelectorMixin(LitElement) {

	static get characterSelectorClickEventName() {
		return 'd2l-emoji-selector-click';
	}

	static get characterSelectorStorageKey() {
		return 'd2l-emoji-selector';
	}

	render() {
		return this._characterSelectorRender(emojis);
	}

}

customElements.define('d2l-emoji-selector', EmojiSelector);
