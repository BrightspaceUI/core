import '../colors/colors.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { css, html, LitElement } from 'lit';
import { PropertyRequiredMixin } from '../../mixins/property-required/property-required-mixin.js';

const keyCodes = Object.freeze({
	END: 35,
	HOME: 36,
	LEFT: 37,
	RIGHT: 39
});

/**
 * A toolbar that provides a slot for toolbar items
 * @slot - Slot for toolbar items (ex. ``)
 */
class Toolbar extends PropertyRequiredMixin(LitElement) {

	static properties = {
		/**
		 * Disables interaction with the toolbar and removes it from the tab order
		 * @type {boolean}
		 */
		disabled: { type: Boolean, reflect: true },
		/**
		 * ACCESSIBILITY: REQUIRED: Accessible label for the toolbar
		 * @type {string}
		 */
		label: { type: String, required: true },
		/**
		 * Hides the border
		 * @type {boolean}
		 */
		noBorder: { type: Boolean, reflect: true, attribute: 'no-border' }
	};

	static styles = css`
		:host {
			display: inline-block;
		}
		:host([hidden]) {
			display: none;
		}
		.container {
			border-block-end: 1px solid var(--d2l-theme-border-color-standard);
			display: flex;
			flex-wrap: wrap;
			gap: 4px;
			padding-block-end: 4px;
		}
		:host([no-border]) .container {
			border: none;
			padding-block-end: 0;
		}
	`;

	constructor() {
		super();
		this.disabled = false;
		this.label = '';
		this.noBorder = false;
	}

	render() {
		return html`
			<div
				aria-disabled="${this.disabled ? 'true' : 'false'}"
				aria-label="${this.label}"
				class="container"
				@keydown="${this.#handleKeyDown}"
				role="toolbar">
				<slot ${ref(this.#slotRef)} @slotchange="${this.#handleSlotChange}"></slot>
			</div>
		`;
	}

	willUpdate(changedProperties) {
		super.willUpdate(changedProperties);
		if (changedProperties.has('disabled')) this.#updateDisabledItems(this.#getFocusables());
	}

	focus() {
		if (this.disabled) return;
		const focusables = this.#getFocusables();
		const item = focusables.find(item => item._activeFocusable);
		if (!item) return;
		item.focus();
	}

	setActiveFocusable(focusable) {
		const focusables = this.#getFocusables();
		if (focusables.length === 0) return;

		const focusableExists = !!focusables.find(item => item === focusable);
		if (!focusableExists) return;

		const currentFocusable = focusables.find(item => item._activeFocusable);
		if (currentFocusable) currentFocusable._activeFocusable = false;

		focusable._activeFocusable = true;
	}

	#slotRef = createRef();

	#getFocusables() {
		return this.#slotRef.value?.assignedElements({ flatten: true })
			.filter(elem => elem.isToolbarItem) ?? [];
	}

	async #handleKeyDown(e) {
		if (this.disabled) return;

		// todo: don't steal focus if arrow key originated from inside a dropdown

		if (e.keyCode !== keyCodes.LEFT && e.keyCode !== keyCodes.RIGHT && e.keyCode !== keyCodes.HOME && e.keyCode !== keyCodes.END) return;

		const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
		const focusables = this.#getFocusables();
		if (focusables.length === 0) return;

		const index = focusables.findIndex(item => item._activeFocusable);
		focusables[index]._activeFocusable = false;

		let focusable;
		if (isRtl && e.keyCode === keyCodes.LEFT) {
			if (index === focusables.length - 1) focusable = focusables[0];
			else focusable = focusables[index + 1];
		} else if (isRtl && e.keyCode === keyCodes.RIGHT) {
			if (index === 0) focusable = focusables[focusables.length - 1];
			else focusable = focusables[index - 1];
		} else if (e.keyCode === keyCodes.LEFT) {
			if (index === 0) focusable = focusables[focusables.length - 1];
			else focusable = focusables[index - 1];
		} else if (e.keyCode === keyCodes.RIGHT) {
			if (index === focusables.length - 1) focusable = focusables[0];
			else focusable = focusables[index + 1];
		} else if (e.keyCode === keyCodes.HOME) {
			focusable = focusables[0];
		} else if (e.keyCode === keyCodes.END) {
			focusable = focusables[focusables.length - 1];
		}

		// prevent default so page doesn't scroll when hitting HOME/END
		e.preventDefault();

		focusable._activeFocusable = true;
		await focusable.updateComplete;
		requestAnimationFrame(() => focusable.focus());
	}

	#handleSlotChange() {
		const focusables = this.#getFocusables();
		this.#resetActiveFocusable(focusables);
		this.#updateDisabledItems(focusables);
	}

	#resetActiveFocusable(focusables) {
		if (focusables.length === 0) return;

		const item = focusables.find(item => item._activeFocusable);
		if (item) item._activeFocusable = false;

		focusables[0]._activeFocusable = true;
	}

	#updateDisabledItems(focusables) {
		for (const item of focusables) item._disabledByToolbar = this.disabled;
	}

}

customElements.define('d2l-toolbar', Toolbar);
