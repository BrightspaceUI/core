import { expect, fixture, focusElem, hoverElem, html, oneEvent } from '@brightspace-ui/testing';
import { createEmojiSelector } from './emoji-fixtures.js';

describe('d2l-emoji-selector', () => {

	[
		{ name: 'normal', allColorModes: true, template: createEmojiSelector() },
		{ name: 'rtl', rtl: true, template: createEmojiSelector() }
	].forEach(({ action, allColorModes, name, rtl, template }) => {
		it(name, async() => {
			const elem = await fixture(template, { rtl });
			if (action) await action(elem);
			await expect(elem).to.be.golden({ allColorModes });
		});
	});

});
