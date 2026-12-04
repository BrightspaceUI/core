import { createEmojiSelector, getEmojiElem } from './emoji-fixtures.js';
import { expect, fixture, focusElem } from '@brightspace-ui/testing';

describe('d2l-emoji-selector', () => {

	[
		{ name: 'normal', allColorModes: true, template: createEmojiSelector() },
		{ name: 'rtl', rtl: true, template: createEmojiSelector() },
		{ name: 'focus', allColorModes: true, template: createEmojiSelector(), action: elem => focusElem(getEmojiElem(elem, '😃')) }
	].forEach(({ action, allColorModes, name, rtl, template }) => {
		it(name, async() => {
			const elem = await fixture(template, { rtl });
			if (action) await action(elem);
			await expect(elem).to.be.golden({ allColorModes });
		});
	});

});
