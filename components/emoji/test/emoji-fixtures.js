import '../emoji-selector.js';
import { html } from '@brightspace-ui/testing';

export function createEmojiSelector() {
	return html`
		<d2l-emoji-selector></d2l-emoji-selector>
	`;
}

export function getEmojiElem(elem, emoji) {
	return [...elem.shadowRoot.querySelectorAll('.emoji')].find(emojiElem => emojiElem.dataset.key === emoji);
}

export function getEmojiElemByIndex(elem, groupKey, index) {
	const groupElem = getEmojiGroupElem(elem, groupKey);
	return [...groupElem.querySelectorAll('.emoji')][index];
}

export function getEmojiGroupElem(elem, groupKey) {
	return elem.shadowRoot.querySelector(`.emoji-group[data-key="${groupKey}"]`);
}
