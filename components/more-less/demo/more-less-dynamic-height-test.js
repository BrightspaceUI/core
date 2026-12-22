import '../more-less.js';
import { html, LitElement, nothing } from 'lit';

class MoreLessDynamicHeightTest extends LitElement {

	static properties = {
		breakpoints: { type: Boolean }
	};

	constructor() {
		super();
		this.breakpoints = false;
		this.#moreLess = null;
		this.#defaultHeight = null;
		this.#resizeObserver = new ResizeObserver(this.#onBreakPointChange);
	}

	disconnectedCallback() {
		this.#resizeObserver.disconnect();
		super.disconnectedCallback();
	}

	firstUpdated() {
		this.#moreLess = this.shadowRoot.getElementById('dynamic-height');
		this.#defaultHeight = this.#moreLess.height;
		if (this.breakpoints) this.#resizeObserver.observe(this.#moreLess);
	}

	render() {
		const buttons = !this.breakpoints ? html`
			<button @click="${this.#changeHeight}">Change Height</button>
			<button @click="${this.#resetHeight}">Reset Height</button>
			<hr>
		` : nothing;
		return html`
			${buttons}
			<d2l-more-less id="dynamic-height">
				<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>

				<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
			</d2l-more-less>
		`;
	}

	#moreLess;
	#defaultHeight;
	#resizeObserver;

	#onBreakPointChange = (entries) => {
		for (const entry of entries) {
			const width = entry.contentRect.width;
			if (width <= 300) {
				this.#moreLess.setHeight('16em');
			} else if (width > 300 && width <= 600) {
				this.#moreLess.setHeight('8em');
			} else if (width > 600) {
				this.#moreLess.setHeight('4em');
			}
		}
	};

	#changeHeight() {
		if (this.#moreLess) this.#moreLess.setHeight('16em');
	}

	#resetHeight() {
		if (this.#moreLess) this.#moreLess.setHeight(this.#defaultHeight);
	}

}

customElements.define('d2l-more-less-dynamic-height-test', MoreLessDynamicHeightTest);
