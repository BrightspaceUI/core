import './emoji-selector.js';
import { html, LitElement, nothing } from 'lit';
import { CharacterDropdownMixin } from './character-dropdown-mixin.js';

/**
 * A dropdown content component for selecting an emoji.
 * @fires d2l-dropdown-emoji-select - Dispatched when an emoji is selected. The `detail` contains the emoji selected.
 */
class EmojiDropdown extends CharacterDropdownMixin(LitElement) {

	constructor() {
		super();
		// override popover default max width 370px
		this.minWidth = 398;
		this.maxWidth = 398;
	}

	static get selectorElementSelector() {
		return 'd2l-emoji-selector';
	}

	render() {
		const selector = html`<d2l-emoji-selector
			@d2l-emoji-selector-click="${this.#handleEmojiSelectorClick}">
		</d2l-emoji-selector>`;
		return super.render(nothing, selector);
	}

	#handleEmojiSelectorClick(e) {
		this._handleSelectorClick(e, 'd2l-dropdown-emoji-select');
	}

}

customElements.define('d2l-dropdown-emoji', EmojiDropdown);
