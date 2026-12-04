import { clickElem, expect, fixture, oneEvent, runConstructor } from '@brightspace-ui/testing';
import { createEmojiSelector, getCharElemByIndex } from './character-fixtures.js';

describe('d2l-emoji-selector', () => {

	describe('constructor', () => {

		it('should construct', () => {
			runConstructor('d2l-emoji-selector');
		});

	});

	describe('general', () => {

		it('dispatches the d2l-emoji-selector-click event when character is clicked', async() => {
			const elem = await fixture(createEmojiSelector());
			const charToClick = getCharElemByIndex(elem, 'smileysAndEmotion', 0);
			clickElem(charToClick);
			const e = await oneEvent(elem, 'd2l-emoji-selector-click');
			expect(e.detail.char).to.equal(charToClick.dataset.key);
		});

	});

});
