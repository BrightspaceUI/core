import { DropdownPopoverMixin } from '../dropdown/dropdown-popover-mixin.js';

export const CharacterDropdownMixin = superclass => class extends DropdownPopoverMixin(superclass) {

	constructor() {
		super();
		this.maxWidth = 395;
	}

	firstUpdated(changedProperties) {
		super.firstUpdated(changedProperties);
		this.addEventListener('d2l-dropdown-close', this.#handleDropdownClose);
	}

	#handleDropdownClose() {
		this.shadowRoot.querySelector('d2l-emoji-selector').resetActiveFocusables();
	}

};
