import { expect, fixture } from '@brightspace-ui/testing';
import { createTestDropdown } from './character-fixtures.js';

function runItemTest({ action, name, template }) {
	it(name, async() => {
		const elem = await fixture(template);
		if (action) await action(elem);
		await expect(elem).to.be.accessible();
	});
}

describe('CharacterDropdownMixin', () => {
	[
		{ name: 'normal', template: createTestDropdown() },
		{ name: 'opened', template: createTestDropdown({ opened: true }) }
	].forEach(runItemTest);
});
