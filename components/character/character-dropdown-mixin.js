import { DropdownPopoverMixin } from '../dropdown/dropdown-popover-mixin.js';

export const CharacterDropdownMixin = superclass => class extends DropdownPopoverMixin(superclass) {

	constructor() {
		super();
		// override popover default max width 370px
		this.minWidth = 398;
		this.maxWidth = 398;
	}

	static get selectorElementSelector() {
		throw new Error('CharacterDropdownMixin requires selectorElementSelector');
	}

	firstUpdated(changedProperties) {
		super.firstUpdated(changedProperties);
		this.addEventListener('d2l-dropdown-close', () => {
			const selector = this.constructor.selectorElementSelector;
			if (!selector) return;
			this.shadowRoot.querySelector(selector).resetActiveFocusables();
		});
	}

	_selectCharacter(char, eventName) {
		this.dispatchEvent(new CustomEvent(eventName, { detail: { char } }));
		this.close();
	}

};
