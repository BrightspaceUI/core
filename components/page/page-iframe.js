import { css, html, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { PagePanelMixin, pagePanelStyles } from './page-panel-mixin.js';

/**
 * Component to be placed in the main default slot of d2l-page, providing a panel with optional header
 * @slot - The main content of the main page panel
 * @slot header-start - Optional start content of the main page header
 * @slot header-end - Optional end content of the main page header
 */
class PageIframe extends PagePanelMixin(LitElement) {

	static styles = [pagePanelStyles, css`
		.panel-header {
			top: var(--d2l-page-header-height, 0);
		}
		.panel {
			height: calc(100vh - var(--d2l-page-header-height) - var(--d2l-page-panel-header-height, 0));
			line-height: 0;
			min-height: calc(100vh - var(--d2l-page-header-height) - var(--d2l-page-panel-header-height, 0));
			padding: 0;
		}
		:host(:not([_can-resize])) .panel {
			height: calc(100vh
				- var(--d2l-page-header-height, 0)
				- var(--d2l-page-panel-header-height, 0)
				- var(--d2l-page-footer-height, 0)
			);
			min-height: unset;
		}
		iframe {
			border: 0;
			height: 100%;
			width: 100%;
		}
	`];

	#resizeObserver;

	constructor() {
		super();
		this._canResize = false;

		this.#resizeObserver = new ResizeObserver(entries => {
			for (const entry of entries) {
				if (entry.target.classList.contains('panel-header')) {
					this.style.setProperty('--d2l-page-panel-header-height', `${entry.target.offsetHeight}px`);
				}
			}
		});
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		this.#resizeObserver.disconnect();
	}

	static properties = {
		src: { type: String, attribute: 'src' },
		srcdoc: { type: Object, attribute: 'srcdoc' },
		_canResize: { type: Boolean, attribute: '_can-resize', reflect: true },
		_srcdoc: { state: true }
	}

	firstUpdated() {
		const header = this.shadowRoot.querySelector('.panel-header');
		if (header) this.#resizeObserver.observe(header);
	}

	willUpdate(changedProperties) {
		if (changedProperties.has('srcdoc')) {
			this._srcdoc = this.#toHtmlString(this.srcdoc) || null;
		}
	}

	render() {
		return this._renderPanel(html`
			<iframe @load="${this.#handleIframeLoad}" id="iframe" src="${this.src}" srcdoc="${ifDefined(this._srcdoc)}"></iframe>
		`);
	}

	#handleIframeLoad({ target }) {
		debugger;
		this.shadowRoot.querySelector('.panel').style.height = 'revert-rule';
		this._canResize = Boolean(target.contentDocument);
		this.#initResizing(target);
	}

	#initResizing(iframe) {
		this.shadowRoot.querySelector('.panel').style.height = `${iframe.contentDocument.documentElement.scrollHeight + 1}px`;
	}

	#toHtmlString(value) {
		if (value === null || value === undefined || typeof value === 'boolean' || typeof value === 'symbol') return ''; // includes lit's `nothing`
		if (Array.isArray(value)) return value.map(v => this.#toHtmlString(v)).join('');
		if (value.strings && value.values) {
			return value.strings.reduce((acc, str, i) => acc + str + (i < value.values.length ? this.#toHtmlString(value.values[i]) : ''), '');
		}
		return String(value);
	}
}

customElements.define('d2l-page-iframe', PageIframe);
