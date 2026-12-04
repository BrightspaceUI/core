import { createTestSelector, getCharElem } from './character-fixtures.js';
import { expect, fixture, focusElem } from '@brightspace-ui/testing';

describe('character-selector-mixin', () => {

	[
		{ name: 'normal', allColorModes: true, template: createTestSelector() },
		{ name: 'rtl', rtl: true, template: createTestSelector() },
		{ name: 'focus', allColorModes: true, template: createTestSelector(), action: elem => focusElem(getCharElem(elem, '😃')) }
	].forEach(({ action, allColorModes, name, rtl, template }) => {
		it(name, async() => {
			const elem = await fixture(template, { rtl });
			if (action) await action(elem);
			await expect(elem).to.be.golden({ allColorModes });
		});
	});

});
