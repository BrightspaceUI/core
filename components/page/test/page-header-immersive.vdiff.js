import { BREAKPOINT_1, BREAKPOINT_2, BREAKPOINT_3, BREAKPOINT_4, BREAKPOINT_5 } from '../page-breakpoints.js';
import { expect, fixture, focusElem, hoverElem, html } from '@brightspace-ui/testing';
import { getBackLink, pageHeaderImmersiveFixtures } from './page-header-immersive-fixtures.js';

describe('d2l-page-header-immersive', () => {

	describe('layout', () => {
		[
			{ name: 'title-actions-iterator', template: pageHeaderImmersiveFixtures.actionsIteratorTitle },
			{ name: 'title-actions', template: pageHeaderImmersiveFixtures.actionsTitle },
			{ name: 'title-iterator', template: pageHeaderImmersiveFixtures.iteratorTitle },
			{ name: 'title', template: pageHeaderImmersiveFixtures.titleOnly },
			{ name: 'actions-iterator', template: pageHeaderImmersiveFixtures.actionsIteratorNoTitle },
			{ name: 'actions-only', template: pageHeaderImmersiveFixtures.actionsNoTitle },
			{ name: 'iterator-only', template: pageHeaderImmersiveFixtures.iteratorNoTitle },
			{ name: 'back-only', template: pageHeaderImmersiveFixtures.backOnly },
		].forEach(({ name, template }) => {
			[1000, BREAKPOINT_5, BREAKPOINT_4, BREAKPOINT_3, BREAKPOINT_2, BREAKPOINT_1].forEach(width => {
				it(`${name}-${width}`, async() => {
					const elem = await fixture(template, { pagePadding: false, viewport: { width } });
					await expect(elem).to.be.golden({ margin: 0 });
				});
			});
			it(`${name}-rtl`, async() => {
				const elem = await fixture(template, { pagePadding: false, rtl: true });
				await expect(elem).to.be.golden({ margin: 0 });
			});
		});
	});

	describe('title', () => {
		[
			{ name: 'subtitle-only', template: pageHeaderImmersiveFixtures.subtitleOnly },
			{ name: 'custom', template: pageHeaderImmersiveFixtures.titleCustom },
			{ name: 'title-only', template: pageHeaderImmersiveFixtures.titleOnly },
			{ name: 'overflow', template: pageHeaderImmersiveFixtures.titleOverflow },
			{ name: 'title-subtitle', template: pageHeaderImmersiveFixtures.titleSubtitle },
			{ name: 'hidden', template: pageHeaderImmersiveFixtures.titleSubtitle, width: 200 }
		].forEach(({ name, template, width }) => {
			it(name, async() => {
				const elem = await fixture(template, width ? { pagePadding: false, viewport: { width } } : { pagePadding: false });
				await expect(elem).to.be.golden({ margin: 0 });
			});
		});
	});

	describe('back', () => {

		[
			{ name: 'custom-text', template: pageHeaderImmersiveFixtures.backCustomText },
			{ name: 'only', template: pageHeaderImmersiveFixtures.backOnly },
			{ name: 'short', template: pageHeaderImmersiveFixtures.backCustomText, width: BREAKPOINT_3 },
			{ name: 'compact', template: pageHeaderImmersiveFixtures.backOnly, width: BREAKPOINT_5 },
			{ name: 'hover', template: pageHeaderImmersiveFixtures.backOnly, action: hoverElem },
			{ name: 'focus', template: pageHeaderImmersiveFixtures.backOnly, action: focusElem }
		].forEach(({ name, template, action, width }) => {
			it(name, async() => {
				const elem = await fixture(template, width ? { pagePadding: false, viewport: { width } } : { pagePadding: false });
				if (action) {
					await action(getBackLink(elem));
				}
				await expect(elem).to.be.golden({ margin: 0 });
			});
		});

	});

	describe('error', () => {

		it('no-parent-page', async() => {
			const elem = await fixture(html`<d2l-page-header-immersive></d2l-page-header-immersive>`, { pagePadding: false });
			await expect(elem).to.be.golden({ margin: 0 });
		});

	});

	describe('width-type', () => {

		[
			{ name: 'normal' },
			{ name: 'wide' },
			{ name: 'fullscreen' },
		].forEach(({ name }) => {
			it(name, async() => {
				const elem = await fixture(pageHeaderImmersiveFixtures.actionsIteratorTitle, { pagePadding: false, viewport: { width: 1700 } });
				elem.setAttribute('width-type', name);
				await expect(elem).to.be.golden({ margin: 0 });
			});
		});

	});

});
