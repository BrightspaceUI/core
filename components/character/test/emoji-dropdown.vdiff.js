import { expect, fixture } from '@brightspace-ui/testing';
import { createEmojiDropdown } from './character-fixtures.js';

describe('d2l-dropdown-emoji', () => {

	[
		{ name: 'normal', allColorModes: true, template: createEmojiDropdown({ opened: true }) }
	].forEach(({ action, allColorModes, name, rtl, template }) => {
		it(name, async() => {
			const elem = await fixture(template, { rtl });
			if (action) await action(elem);
			await expect(elem).to.be.golden({ allColorModes });
		});
	});

});
