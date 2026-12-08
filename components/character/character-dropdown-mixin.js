import { DropdownPopoverMixin } from '../dropdown/dropdown-popover-mixin.js';

export const CharacterDropdownMixin = superclass => class extends DropdownPopoverMixin(superclass) {

	constructor() {
		super();
		this.maxWidth = 395;
	}

	static get selectorElementSelector() {
		return null;
	}

	firstUpdated(changedProperties) {
		super.firstUpdated(changedProperties);
		this.addEventListener('d2l-dropdown-close', () => {
			const selector = this.constructor.selectorElementSelector;
			if (!selector) return;
			this.shadowRoot.querySelector(selector).resetActiveFocusables();
		});
	}

	_handleSelectorClick(e, eventName) {
		this.dispatchEvent(new CustomEvent(eventName, { detail: { char: e.detail.char } }));
		this.close();
	}

};
