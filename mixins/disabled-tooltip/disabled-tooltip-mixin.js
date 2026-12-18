import { css, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

export const disabledTooltipTargetStyles = css`
	.d2l-disabled-tooltip-target[disabled].d2l-hovering,
	.d2l-disabled-tooltip-target[disabled]:hover,
	.d2l-disabled-tooltip-target[disabled]:focus,
	.d2l-disabled-tooltip-target[aria-disabled="true"].d2l-hovering,
	.d2l-disabled-tooltip-target[aria-disabled="true"]:hover,
	.d2l-disabled-tooltip-target[aria-disabled="true"]:focus {
		cursor: default;
		opacity: 1;
		position: relative;
	}
	.d2l-disabled-tooltip-target[disabled].d2l-hovering::before,
	.d2l-disabled-tooltip-target[disabled]:hover::before,
	.d2l-disabled-tooltip-target[disabled]:focus::before,
	.d2l-disabled-tooltip-target[aria-disabled="true"].d2l-hovering::before,
	.d2l-disabled-tooltip-target[aria-disabled="true"]:hover::before,
	.d2l-disabled-tooltip-target[aria-disabled="true"]:focus::before {
		background-color: var(--d2l-disabled-tooltip-mask-color, var(--d2l-theme-background-color-base));
		border-radius: inherit;
		content: "";
		inset: 0;
		opacity: var(--d2l-theme-opacity-disabled-control);
		position: absolute;
	}
`;
export const DisabledTooltipMixin = superclass => class extends superclass {
	static properties = {
		/**
		 * Disables the control
		 * @type {boolean}
		 */
		disabled: { type: Boolean, reflect: true },
		/**
		 * Tooltip text when disabled
		 * @type {string}
		 */
		disabledTooltip: { type: String, attribute: 'disabled-tooltip' },
		/**
		 * Let the disabled tooltip adjust to the content width
		 * @type {boolean}
		 */
		disabledTooltipAutoWidth: { type: Boolean, attribute: 'disabled-tooltip-auto-width' },
	};

	constructor() {
		super();
		this.disabled = false;
		this.disabledTooltipAutoWidth = false;
	}

	get _ariaDisabledAttribute() {
		return ifDefined(this._hasDisabledTooltip ? 'true' : undefined);
	}

	get _disabled() {
		return this.disabled && !this.disabledTooltip;
	}

	get _hasDisabledTooltip() {
		return this.disabled && this.disabledTooltip;
	}

	_renderDisabledTooltip(controlId, { align = undefined, forceShow = false, position = undefined } = {}) {
		if (!this._hasDisabledTooltip) return nothing;
		return html`<d2l-tooltip
			align=${ifDefined(align)}
			?auto-width=${this.disabledTooltipAutoWidth}
			class="vdiff-target"
			for="${controlId}"
			?force-show=${forceShow}
			position=${ifDefined(position)}>
			${this.disabledTooltip}
		</d2l-tooltip>`;
	}
};
