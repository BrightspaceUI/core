
import '../page-header-custom.js';
import { css, html, LitElement } from 'lit';
import { RequesterMixin } from '../../../mixins/provider/provider-mixin.js';

class PageHeaderImmersiveDemo extends RequesterMixin(LitElement) {

	static styles = css`
		:host {
			display: block;
		}
		.container {
			align-items: center;
			display: flex;
			height: 3.1rem;
		}
	`;

	connectedCallback() {
		super.connectedCallback();
		const configurePageHeader = this.requestInstance('d2l-page-header-configure');
		if (configurePageHeader) {
			configurePageHeader({ sticky: true });
		}
	}

	render() {
		return html`
			<d2l-page-header-custom>
				<div slot="top" class="container">Immersive Header Demo</div>
			</d2l-page-header-custom>
		`;
	}
}

customElements.define('d2l-page-header-immersive-demo', PageHeaderImmersiveDemo);
