import { expect, fixture, focusElem, hoverElem } from '@brightspace-ui/testing';
import { createEmojiSelector } from './emoji-fixtures.js';

function runItemTest({ action, name, template }) {
	it(name, async() => {
		const elem = await fixture(template);
		if (action) await action(elem);
		await expect(elem).to.be.accessible();
	});
}

describe('d2l-emoji-selector', () => {

	[
		{ name: 'normal', template: createEmojiSelector() },
		{ name: 'hover', template: createEmojiSelector(), action: elem => hoverElem(elem.shadowRoot.querySelector('button')) },
		{ name: 'focus', template: createEmojiSelector(), action: elem => focusElem(elem.shadowRoot.querySelector('button')) }
	].forEach(runItemTest);

});
