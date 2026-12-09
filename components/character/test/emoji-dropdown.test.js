import { clickElem, expect, fixture, oneEvent, runConstructor } from '@brightspace-ui/testing';
import { createEmojiDropdown, getCharElemByIndex, getDropdownSelector } from './character-fixtures.js';

describe('d2l-dropdown-emoji', () => {

	describe('constructor', () => {

		it('should construct', () => {
			runConstructor('d2l-dropdown-emoji');
		});

	});

	describe('general', () => {

		it('dispatches the d2l-dropdown-emoji-select event and closes dropdown when emoji is clicked', async() => {
			const elem = await fixture(createEmojiDropdown({ opened: true }));
			const emojiDropdownElem = elem.querySelector(':last-child');
			const emojiSelectorElem = getDropdownSelector(emojiDropdownElem);

			const emojiToClick = getCharElemByIndex(emojiSelectorElem, 'smileysAndEmotion', 0);
			clickElem(emojiToClick);

			const events = await Promise.all([
				oneEvent(emojiDropdownElem, 'd2l-dropdown-emoji-select'),
				oneEvent(emojiDropdownElem, 'd2l-dropdown-close')
			]);

			expect(events[0].detail.char).to.equal(emojiToClick.dataset.key);
			expect(emojiDropdownElem.opened).to.equal(false);
		});

	});

});
