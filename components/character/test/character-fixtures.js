import '../../button/button-subtle.js';
import '../../dropdown/dropdown.js';
import '../emoji-dropdown.js';
import '../emoji-selector.js';
import { html, LitElement, nothing } from 'lit';
import { html as staticHtml, unsafeStatic } from 'lit/static-html.js';
import { CharacterDropdownMixin } from '../character-dropdown-mixin.js';
import { CharacterSelectorMixin } from '../character-selector-mixin.js';
import { defineCE } from '@brightspace-ui/testing';

const testChars = [
	{
		key: 'smileysEmotion',
		chars: {
			'😀': { desc: 'grinning face' },
			'😃': { desc: 'grinning face with big eyes' },
			'😄': { desc: 'grinning face with smiling eyes' },
			'😁': { desc: 'beaming face with smiling eyes' },
			'😆': { desc: 'grinning squinting face' },
			'😅': { desc: 'grinning face with sweat' },
			'🤣': { desc: 'rolling on the floor laughing' },
			'😂': { desc: 'face with tears of joy' },
			'🙂': { desc: 'slightly smiling face' },
			'🙃': { desc: 'upside-down face' },
			'🫠': { desc: 'melting face' },
			'😉': { desc: 'winking face' },
			'😊': { desc: 'smiling face with smiling eyes' },
			'😇': { desc: 'smiling face with halo' },
			'🥰': { desc: 'smiling face with hearts' },
			'😍': { desc: 'smiling face with heart-eyes' },
			'🤩': { desc: 'star-struck' },
			'😘': { desc: 'face blowing a kiss' },
			'😗': { desc: 'kissing face' },
			'☺️': { desc: 'smiling face' },
			'😚': { desc: 'kissing face with closed eyes' },
			'😙': { desc: 'kissing face with smiling eyes' },
			'🥲': { desc: 'smiling face with tear' },
			'😋': { desc: 'face savoring food' },
			'😛': { desc: 'face with tongue' },
			'😜': { desc: 'winking face with tongue' },
			'🤪': { desc: 'zany face' },
			'😝': { desc: 'squinting face with tongue' },
			'🤑': { desc: 'money-mouth face' },
			'🤗': { desc: 'smiling face with open hands' },
			'🤭': { desc: 'face with hand over mouth' }
		}
	}, {
		key: 'peopleBody',
		chars: {
			'👋': { desc: 'waving hand', skinTone: 1 },
			'🤚': { desc: 'raised back of hand', skinTone: 1 },
			'🖐️': { desc: 'hand with fingers splayed', skinTone: 1 },
			'✋': { desc: 'raised hand', skinTone: 1 },
			'🖖': { desc: 'vulcan salute', skinTone: 1 },
			'🫱': { desc: 'rightwards hand', skinTone: 1 },
			'🫲': { desc: 'leftwards hand', skinTone: 1 },
			'🫳': { desc: 'palm down hand', skinTone: 1 },
			'🫴': { desc: 'palm up hand', skinTone: 1 },
			'🫷': { desc: 'leftwards pushing hand', skinTone: 1 },
			'🫸': { desc: 'rightwards pushing hand', skinTone: 1 },
			'👌': { desc: 'OK hand', skinTone: 1 },
			'🤌': { desc: 'pinched fingers', skinTone: 1 },
			'🤏': { desc: 'pinching hand', skinTone: 1 },
			'✌️': { desc: 'victory hand', skinTone: 1 }
		}
	}
];

export const storageKey = 'd2l-test-selector';

const selectorTagName = defineCE(class extends CharacterSelectorMixin(LitElement) {
	constructor() {
		super();
		this._chars = testChars;
	}
	static get characterSelectorClickEventName() {
		return 'd2l-test-selector-click';
	}
	static get characterSelectorStorageKey() {
		return storageKey;
	}
});

const dropdownTagName = defineCE(class extends CharacterDropdownMixin(LitElement) {
	static get characterDropdownSelectorElementSelector() {
		return selectorTagName;
	}
	render() {
		const selector = staticHtml`<${unsafeStatic(selectorTagName)}
			@d2l-test-selector-click="${e => this._characterDropdownSelectCharacter(e.detail.char, 'd2l-test-dropdown-select')}">
		</${unsafeStatic(selectorTagName)}>`;
		return super.render(nothing, selector);
	}
});

export function createEmojiDropdown({ opened = false } = {}) {
	return html`
		<d2l-dropdown>
			<d2l-button-subtle text="Select!" class="d2l-dropdown-opener"></d2l-button-subtle>
			<d2l-dropdown-emoji ?opened="${opened}" class="vdiff-include"></d2l-dropdown-emoji>
		</d2l-dropdown>
	`;
}

export function createEmojiSelector() {
	return html`<d2l-emoji-selector></d2l-emoji-selector>`;
}

export function createTestDropdown({ opened = false } = {}) {
	return staticHtml`
		<d2l-dropdown>
			<d2l-button-subtle text="Select!" class="d2l-dropdown-opener"></d2l-button-subtle>
			<${unsafeStatic(dropdownTagName)} ?opened="${opened}"></${unsafeStatic(dropdownTagName)}>
		</d2l-dropdown>
	`;
}

export function createTestSelector() {
	return staticHtml`<${unsafeStatic(selectorTagName)}></${unsafeStatic(selectorTagName)}>`;
}

export function getActiveFocusable(elem, groupKey) {
	return elem._activeFocusables[groupKey];
}

export function getCharElem(elem, char) {
	return [...elem.shadowRoot.querySelectorAll('.char')].find(charElem => charElem.dataset.key === char);
}

export function getCharElemByIndex(elem, groupKey, index) {
	const groupElem = getCharGroupElem(elem, groupKey);
	return [...groupElem.querySelectorAll('.char')][index];
}

export function getCharGroupElem(elem, groupKey) {
	return elem.shadowRoot.querySelector(`.char-group[data-key="${groupKey}"]`);
}

export function getDropdownSelector(elem) {
	const selectorTagName = elem.constructor.characterDropdownSelectorElementSelector;
	return elem.shadowRoot.querySelector(selectorTagName);
}

export function setActiveFocusable(elem, groupKey, char) {
	elem._activeFocusables[groupKey] = char;
	elem.requestUpdate();
	return elem.updateComplete;
}
