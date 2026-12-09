import { CharacterSelectorMixin } from './character-selector-mixin.js';
import { emojis } from './emojis.js';
import { LitElement } from 'lit';

/**
 * A component for selecting an emoji.
 * @fires d2l-emoji-selector-click - Dispatched when clicked. The `detail` contains the emoji selected.
 */
class EmojiSelector extends CharacterSelectorMixin(LitElement) {

	static get selectorClickEventName() {
		return 'd2l-emoji-selector-click';
	}

	render() {
		return this._renderSelector(emojis);
	}

}

customElements.define('d2l-emoji-selector', EmojiSelector);
