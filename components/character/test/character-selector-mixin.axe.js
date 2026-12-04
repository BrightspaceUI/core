import { createTestSelector, getCharElem } from './character-fixtures.js';
import { expect, fixture, focusElem, hoverElem } from '@brightspace-ui/testing';

function runItemTest({ action, name, template }) {
	it(name, async() => {
		const elem = await fixture(template);
		if (action) await action(elem);
		await expect(elem).to.be.accessible();
	});
}

describe('CharacterSelectorMixin', () => {

	[
		{ name: 'normal', template: createTestSelector() },
		{ name: 'hover', template: createTestSelector(), action: elem => hoverElem(getCharElem(elem, '😀')) },
		{ name: 'focus', template: createTestSelector(), action: elem => focusElem(getCharElem(elem, '😀')) }
	].forEach(runItemTest);

});
