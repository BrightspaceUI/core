import { css, html, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { PagePanelMixin, pagePanelStyles } from './page-panel-mixin.js';

const MESSAGE_TYPES = {
	init: 'd2l-page-iframe-init',
	ready: 'd2l-page-iframe-ready',
	resize: 'd2l-page-iframe-resize'
};

// How long to keep retrying a back/forward scroll restore while the iframe content grows to its full height
const SCROLL_RESTORE_TIMEOUT = 2000;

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
			height: calc(100vh - var(--d2l-page-header-height, 0) - var(--d2l-page-panel-header-height, 0));
			line-height: 0;
			min-height: calc(100vh - var(--d2l-page-header-height, 0) - var(--d2l-page-panel-header-height, 0));
			padding: 0;
		}
		:host(:not([_can-resize])) .panel,
		:host(:not([resize])) .panel {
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

	#currentUrl;
	#lastRestoredY = 0;
	#pendingRestore;
	#resizeObserver;
	#restoreTimeout;
	#scrollPositions = new Map();

	#handleMessage = event => {
		if (!this.resize) return;
		const iframe = this.shadowRoot?.querySelector('iframe');
		// The frame may be cross-origin, so the sender is identified by window rather than origin
		if (!iframe || event.source !== iframe.contentWindow) return;

		switch (event.data?.type) {
			case MESSAGE_TYPES.ready:
				iframe.setAttribute('scrolling', 'no');
				this.#postInit(event.source, event.origin);
				this.#handleNavigation(event.data);
				break;
			case MESSAGE_TYPES.resize:
				if (!Number.isFinite(event.data.height)) return;
				// ready can arrive before the iframe's load event resets the attribute, so set it again here
				iframe.setAttribute('scrolling', 'no');
				this._canResize = true;
				this.shadowRoot.querySelector('.panel').style.height = `${event.data.height}px`;
				this.#applyScrollRestore();
				break;
		}
	};

	#handleScroll = () => {
		// While restoring, a scroll that doesn't match our last programmatic one means the user took over
		if (this.#pendingRestore && Math.abs(window.scrollY - this.#lastRestoredY) > 1) this.#cancelScrollRestore();
		// Don't record intermediate positions while restoring: content may not be tall enough yet
		if (this.#pendingRestore || this.#currentUrl === undefined) return;
		this.#scrollPositions.set(this.#currentUrl, window.scrollY);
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
		window.addEventListener('scroll', this.#handleScroll, { passive: true });
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		window.removeEventListener('message', this.#handleMessage);
		window.removeEventListener('scroll', this.#handleScroll);
		this.#cancelScrollRestore();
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

	#applyScrollRestore() {
		if (!this.#pendingRestore) return;
		const { top } = this.#pendingRestore;
		window.scrollTo({ top, behavior: 'instant' });
		// the browser clamps to what is currently scrollable, so remember where we actually ended up
		this.#lastRestoredY = window.scrollY;
		if (Math.abs(this.#lastRestoredY - top) < 1) this.#cancelScrollRestore();
	}

	#cancelScrollRestore() {
		clearTimeout(this.#restoreTimeout);
		this.#pendingRestore = undefined;
	}

	#handleIframeLoad({ target }) {
		this._canResize = Boolean(target.contentDocument); // null when cross-origin
		if (this._canResize && this.resize) {
			target.setAttribute('scrolling', 'no');
			this.#injectLoader(target.contentDocument);
		} else {
			// cross-origin pages get this back once they report in
			target.removeAttribute('scrolling');
			this.shadowRoot.querySelector('.panel').style.height = 'revert-rule';
		}
		// Cross-origin pages include the loader themselves, so always invite them to start reporting
		if (this.resize) this.#postInit(target.contentWindow, '*');
	}

	#handleNavigation({ url, navigationType }) {
		if (typeof url !== 'string') return;
		const isInitialLoad = this.#currentUrl === undefined;
		this.#cancelScrollRestore();
		// set before scrolling so the resulting scroll event is recorded against the new page
		this.#currentUrl = url;

		if (navigationType === 'back_forward') {
			const top = this.#scrollPositions.get(url);
			if (top === undefined) return;
			this.#pendingRestore = { top };
			this.#restoreTimeout = setTimeout(() => this.#cancelScrollRestore(), SCROLL_RESTORE_TIMEOUT);
			this.#applyScrollRestore();
		} else if (navigationType === 'navigate' && !isInitialLoad) {
			// The iframe is sized to its content, so the host scrolls; a new page should start at the top
			window.scrollTo({ top: 0, behavior: 'instant' });
		}
	}

	#injectLoader(doc) {
		const script = doc.createElement('script');
		script.src = new URL('./page-iframe-client.js', import.meta.url).href;
		script.dataset.resizeSrc = new URL('./page-iframe-resize.js', import.meta.url).href;
		(doc.head ?? doc.documentElement).appendChild(script);
	}

	#postInit(target, origin) {
		// opaque origins serialize as 'null', which is not a valid targetOrigin
		target?.postMessage({ type: MESSAGE_TYPES.init }, origin === 'null' ? '*' : origin);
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
