import { clickElem, expect, fixture, focusElem } from '@brightspace-ui/testing';
import { createTestSelector, getCharElem, storageKey } from './character-fixtures.js';

describe('character-selector-mixin', () => {

	beforeEach(() => {
		localStorage.removeItem(storageKey);
	});

	[
		{ name: 'normal', allColorModes: true, template: createTestSelector() },
		{ name: 'rtl', rtl: true, template: createTestSelector() },
		{ name: 'focus', allColorModes: true, template: createTestSelector(), action: elem => focusElem(getCharElem(elem, '😃')) },
		{ name: 'recently-used', template: createTestSelector(), action: elem => clickElem(getCharElem(elem, '😃')) }
	].forEach(({ action, allColorModes, name, rtl, template }) => {
		it(name, async() => {
			const elem = await fixture(template, { rtl });
			if (action) await action(elem);
			await expect(elem).to.be.golden({ allColorModes });
		});
	});

});
