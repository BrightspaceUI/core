import '../emoji-selector.js';
import { html, LitElement } from 'lit';
import { CharacterSelectorMixin } from '../character-selector-mixin.js';
import { defineCE } from '@brightspace-ui/testing';

const testChars = {
	'smileysAndEmotion': {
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
	},
	'peopleAndBody': {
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
};

const tagName = defineCE(class extends CharacterSelectorMixin(LitElement) {
	static get eventName() {
		return 'd2l-test-selector-click';
	}
	render() {
		return this._renderSelector(testChars);
	}
});

export function createEmojiSelector() {
	return html`
		<d2l-emoji-selector></d2l-emoji-selector>
	`;
}

export function createTestSelector() {
	return `<${tagName}></${tagName}>`;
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
