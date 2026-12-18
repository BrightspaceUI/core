import { css, LitElement } from 'lit';
import { DropdownPopoverMixin } from './dropdown-popover-mixin.js';
import { ThemeMixin } from '../../mixins/theme/theme-mixin.js';
import { useNewPopoverPositioning } from '../popover/popover-mixin.js';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const dropdownDelay = 300;

/**
 * A container for a "d2l-menu". It provides additional support on top of "d2l-dropdown-content" for closing the menu when menu items are selected, resetting to the root of nested menus when reopening and automatic resizing when the menu resizes.
 * @slot - Anything inside of "d2l-dropdown-content" that isn't in the "header" or "footer" slots appears as regular content
 * @slot header - Sticky container at the top of the dropdown
 * @slot footer - Sticky container at the bottom of the dropdown
 * @fires d2l-dropdown-open - Dispatched when the dropdown is opened
 */
class DropdownMenu extends ThemeMixin(DropdownPopoverMixin(LitElement)) {

	static properties = {
		_closeRadio: { type: Boolean, reflect: true, attribute: '_close-radio' },
	};

	static styles = [super.styles, css`
		:host {
			--d2l-dropdown-close-animation-name: d2l-dropdown-close-animation;
		}

		:host([theme="dark"]) {
			--d2l-dropdown-close-animation-name: d2l-dropdown-close-animation-dark;
		}

		:host([_close-radio]) {
			animation: var(--d2l-dropdown-close-animation-name) ${dropdownDelay}ms ease-out;
			animation-delay: 50ms;
		}

		@media (prefers-reduced-motion: reduce) {
			:host([_close-radio]) {
				animation: none !important;
			}
		}
		@keyframes d2l-dropdown-close-animation {
			0% { opacity: 1; transform: translate(0, 0); }
			100% { opacity: 0; transform: translate(0, -10px); }
		}

		@keyframes d2l-dropdown-close-animation-dark {
			0% { opacity: 0.9; transform: translate(0, 0); }
			100% { opacity: 0; transform: translate(0, -10px); }
		}
	`];

	constructor() {
		super();
		this.noAutoFocus = true;
		this.noPadding = true;

		this._closeRadio = false;
		this.#initiallyOpenedSuppressFocus = false;
		this.#maxHeightNonTray = this.maxHeight;
	}

	firstUpdated(changedProperties) {
		super.firstUpdated(changedProperties);

		if (this.opened) this.#initiallyOpenedSuppressFocus = true;

		this.#maxHeightNonTray = this.maxHeight;
		if (this._mobile && this.mobileTray) {
			this.maxHeight = null;
		} else {
			this.maxHeight = this.#maxHeightNonTray;
		}

		this.addEventListener('animationend', this.#handleAnimationEnd);
		this.addEventListener('d2l-dropdown-open', this.#handleOpen);
		this.addEventListener('d2l-dropdown-close', this.#handleClose);
		this.addEventListener('d2l-menu-resize', this.#handleMenuResize);
		this.addEventListener('d2l-menu-item-select', this.#handleSelect);
		this.addEventListener('d2l-selection-action-click', this.#handleSelect);
		this.addEventListener('d2l-menu-item-change', this.#handleChange);
		this.addEventListener('focus', this.#handleFocus);
	}

	#initialResize = true;
	#initializingHeight; // Can be removed once GAUD-10698-use-new-popover-positioning is removed
	#initiallyOpenedSuppressFocus;
	#maxHeightNonTray;

	#getMenuElement() {
		return this.shadowRoot?.querySelector('.dropdown-content > slot')
			.assignedNodes()
			.filter(node => node.hasAttribute && (node.getAttribute('role') === 'menu' || node.getAttribute('role') === 'listbox'))[0];
	}

	#handleAnimationEnd() {
		if (!this._closeRadio) return;
		this._closeRadio = false;
		this.close();
	}

	#handleChange(e) {
		if (e.target.getAttribute('role') !== 'menuitemradio') return;

		if (reduceMotion) {
			// Don't trigger the animation but still wait before closing the dropdown
			setTimeout(() => {
				this.close();
			}, dropdownDelay);
		} else {
			this._closeRadio = true;
		}
	}

	#handleClose(e) {
		if (e.target !== this) return;

		// reset to root view
		const menu = this.#getMenuElement();
		menu.show({ preventFocus: true });
		menu.resetFocusables();
	}

	#handleFocus(e) {
		// ignore focus events originating from inside dropdown content,
		// such as the mobile tray close button, as to not move focus
		if (e.srcElement === this) return;
		this.#getMenuElement().focus();
	}

	#handleMenuResize() {

		if (this._mobile && this.mobileTray) {
			this.maxHeight = null;
		} else {
			this.maxHeight = this.#maxHeightNonTray;
		}
		if (useNewPopoverPositioning) {
			if (!this.#initialResize) this.position();
			this.#initialResize = false;
		} else {
			this.position(undefined, { updateLocation: this.#initializingHeight });
			this.#initializingHeight = false;
		}
		const menu = this.#getMenuElement();
		if (menu.getMenuType() === 'menu-radio') {
			const selected = menu.querySelector('[selected]');
			if (selected !== null) {
				setTimeout(() => selected.scrollIntoView({ block: 'nearest' }), 0);
			}
		}
	}

	#handleOpen(e) {
		if (e.target !== this) return;

		this.#initialResize = true;
		this.#initializingHeight = true;
		this._closeRadio = false;

		const menu = this.#getMenuElement();

		// If dropdown-menu is opened on first render, do not focus
		if (this.#initiallyOpenedSuppressFocus) this.#initiallyOpenedSuppressFocus = false;
		else menu.focus();
	}

	#handleSelect(e) {
		if (['D2L-MENU-ITEM', 'D2L-MENU-ITEM-LINK', 'D2L-SELECTION-ACTION-MENU-ITEM', 'D2L-BUTTON-SPLIT-ITEM'].indexOf(e.target.tagName) < 0) {
			return;
		}
		this.close();
	}

}
customElements.define('d2l-dropdown-menu', DropdownMenu);
