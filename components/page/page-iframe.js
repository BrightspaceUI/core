import { css, html, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { PagePanelMixin, pagePanelStyles } from './page-panel-mixin.js';

const RESIZE_MESSAGE_TYPE = 'd2l-page-iframe-resize';

/**
 * Runs inside the iframe (injected as a script). Reports the content height to the host
 * whenever it changes. Must be fully self-contained since it is serialized via toString().
 */
function observeContentHeight({ type, hostOrigin }) {
	const root = document.documentElement;
	const body = document.body;
	if (!body) return;

	let lastHeight;

	const getHeight = () => {
		// scrollHeight is never smaller than the viewport, so only trust it when content overflows;
		// otherwise the bounding rects let the height shrink back down.
		const rootScrollHeight = root.scrollHeight > root.clientHeight ? root.scrollHeight : 0;
		const bodyScrollHeight = body.scrollHeight > body.clientHeight ? body.scrollHeight : 0;
		return Math.ceil(Math.max(
			rootScrollHeight,
			bodyScrollHeight,
			root.getBoundingClientRect().height,
			body.getBoundingClientRect().height
		));
	};

	const report = () => {
		const height = getHeight();
		if (height === lastHeight) return;
		lastHeight = height;
		window.parent.postMessage({ type, height }, hostOrigin);
	};

	const observer = new ResizeObserver(report);
	observer.observe(root);
	observer.observe(body);
}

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

	#handleMessage = event => {
		const iframe = this.shadowRoot?.querySelector('iframe');
		if (!iframe || event.source !== iframe.contentWindow || event.origin !== window.location.origin) return;
		if (event.data?.type !== RESIZE_MESSAGE_TYPE || !Number.isFinite(event.data.height)) return;
		this.shadowRoot.querySelector('.panel').style.height = `${event.data.height}px`;
	};

	constructor() {
		super();
		this._canResize = false;
		this.resize = false;

		this.#resizeObserver = new ResizeObserver(entries => {
			for (const entry of entries) {
				if (entry.target.classList.contains('panel-header')) {
					this.style.setProperty('--d2l-page-panel-header-height', `${entry.target.offsetHeight}px`);
				}
			}
		});
	}

	connectedCallback() {
		super.connectedCallback();
		window.addEventListener('message', this.#handleMessage);
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		window.removeEventListener('message', this.#handleMessage);
		this.#resizeObserver.disconnect();
	}

	static properties = {
		resize: { type: Boolean, attribute: 'resize' },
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
		this._canResize = Boolean(target.contentDocument); // null when cross-origin
		if (this._canResize && this.resize) {
			this.#initResizing(target.contentDocument);
		} else {
			this.shadowRoot.querySelector('.panel').style.height = 'revert-rule';
		}
	}

	#initResizing(doc) {
		const script = doc.createElement('script');
		script.textContent = `(${observeContentHeight})(${JSON.stringify({ type: RESIZE_MESSAGE_TYPE, hostOrigin: window.location.origin })});`;
		(doc.head ?? doc.documentElement).appendChild(script);
		script.remove();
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
