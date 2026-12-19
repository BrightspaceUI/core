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
		:host {
			/*--d2l-page-padding: 0px;*/
		}
		.panel-header {
			top: var(--d2l-page-header-height, 0);
		}
		.panel {
			height: calc(100vh - var(--d2l-page-header-height) - 71px);
			line-height: 0;
			min-height: calc(100vh - var(--d2l-page-header-height) - 71px);
			padding: 0px;
		}
		iframe {
			border: 0;
			height: 100%;
			width: 100%;
		}
	`];

	static properties = {
		src: { type: String, attribute: 'src' },
		srcdoc: { type: Object, attribute: 'srcdoc' },
		_srcdoc: { state: true }
	}

	willUpdate(changedProperties) {
		if (changedProperties.has('srcdoc')) {
			this._srcdoc = this.#toHtmlString(this.srcdoc) || null;
		}
	}

	render() {
		return this._renderPanel(html`
			<iframe id="iframe" src="${this.src}" srcdoc="${ifDefined(this._srcdoc)}"></iframe>
		`);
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
