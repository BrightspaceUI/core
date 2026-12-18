import { createTestDropdown, getActiveFocusable, getCharGroupElem, getDropdownSelector, setActiveFocusable } from './character-fixtures.js';
import { expect, fixture, oneEvent } from '@brightspace-ui/testing';

describe('CharacterDropdownMixin', () => {

	describe('general', () => {

		it('resets the selector active focusables when the dropdown closes', async() => {

			const elem = await fixture(createTestDropdown({ opened: true }));
			const charDropdownElem = elem.querySelector(':last-child');
			const selectorElem = getDropdownSelector(charDropdownElem);

			// initialize active focusable to something other than the default
			['smileysEmotion', 'peopleBody'].forEach(groupKey => {
				const groupElem = getCharGroupElem(selectorElem, groupKey);
				const initialFocusableElem = groupElem.children[1];
				setActiveFocusable(selectorElem, groupKey, initialFocusableElem.dataset.key);
			});

			await selectorElem.updateComplete;

			expect(getActiveFocusable(selectorElem, 'smileysEmotion')).to.equal('😃');
			expect(getActiveFocusable(selectorElem, 'peopleBody')).to.equal('🤚');

			charDropdownElem.opened = false;
			await oneEvent(charDropdownElem, 'd2l-dropdown-close');

			expect(getActiveFocusable(selectorElem, 'smileysEmotion')).to.be.null;
			expect(getActiveFocusable(selectorElem, 'peopleBody')).to.be.null;

		});

	});

});
