import { expect, fixture } from '@brightspace-ui/testing';
import { tabsFixtures } from './tabs-fixtures.js';

describe('d2l-tabs', () => {

	it('passes all aXe tests', async() => {
		const el = await fixture(tabsFixtures.panelSelectedNone);
		await expect(el).to.be.accessible();
	});

	it('adds aria-controls to the tabs', async() => {
		const el = await fixture(tabsFixtures.panelSelectedNone);
		expect(el.querySelector('#all').getAttribute('aria-controls')).to.equal(el.querySelector('d2l-tab-panel[labelled-by="all"').id);
		expect(el.querySelector('#biology').hasAttribute('aria-controls')).to.be.true;

		const attr = el.querySelector('#biology').getAttribute('aria-controls');
		expect(typeof attr).to.equal('string');
	});

	it('adds aria-labelledby to the panels', async() => {
		const el = await fixture(tabsFixtures.panelSelectedNone);
		expect(el.querySelector('d2l-tab-panel[labelled-by="all"]').getAttribute('aria-labelledby')).to.equal('all');
	});

});
