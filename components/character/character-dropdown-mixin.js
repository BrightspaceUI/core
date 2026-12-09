import { DropdownPopoverMixin } from '../dropdown/dropdown-popover-mixin.js';

export const CharacterDropdownMixin = superclass => class extends DropdownPopoverMixin(superclass) {

	constructor() {
		super();
		// override popover default max width 370px
		this.minWidth = 398;
		this.maxWidth = 398;
	}

	static get characterDropdownSelectorElementSelector() {
		throw new Error('CharacterDropdownMixin requires characterDropdownSelectorElementSelector');
	}

	firstUpdated(changedProperties) {
		super.firstUpdated(changedProperties);
		this.addEventListener('d2l-dropdown-close', () => {
			const selector = this.constructor.characterDropdownSelectorElementSelector;
			if (!selector) return;
			this.shadowRoot.querySelector(selector).characterSelectorResetActiveFocusables();
		});
	}

	_characterDropdownSelectCharacter(char, eventName) {
		this.dispatchEvent(new CustomEvent(eventName, { detail: { char } }));
		this.close();
	}

};
