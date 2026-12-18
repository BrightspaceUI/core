import '../tag-list.js';
import '../tag-list-item.js';
import './tag-list-item-mixin-consumer.js';
import { clickAt, clickElem, defineCE, expect, fixture, focusElem, hoverElem, html, nextFrame, oneEvent, sendKeys, sendKeysElem } from '@brightspace-ui/testing';
import { ifDefined } from 'lit/directives/if-defined.js';
import { LitElement } from 'lit';
import { resetHasDisplayedKeyboardTooltip } from '../tag-list-item-mixin.js';

const viewport = { width: 1500 };
const tagListFirstItemLong = html`
	<d2l-tag-list description="A bunch of example tags">
			<d2l-tag-list-item text="Longer Example Tag - much much much much much much much much longer" class="vdiff-include"></d2l-tag-list-item>
			<d2l-tag-list-item text="Another Example Tag"></d2l-tag-list-item>
			<d2l-tag-list-item text="Example Tag" class="vdiff-include"></d2l-tag-list-item>
	</d2l-tag-list>
`;

const defaultItems = [
	{ key: 'one', text: 'Example Tag' },
	{ key: 'longer', text: 'Longer Example Tag - much much much much much much much much longer' },
	{ key: 'another', text: 'Another Example Tag' },
	{ key: 'custom', custom: html`<d2l-tag-list-item-mixin-consumer name="Custom Tag List Item" class="vdiff-include"></d2l-tag-list-item-mixin-consumer>` },
	{ key: '5', text: 'Example Tag 5 - a longer tag' },
	{ key: '6', text: 'Example Tag 6 - another longer tag', clearable: true },
	{ key: '7', text: 'Example Tag 7' }
];

function renderTagListItems(items) {
	return items.map(item => {
		if (item.custom) return item.custom;
		else return html`<d2l-tag-list-item key="${item.key}" text="${item.text}" class="vdiff-include" ?clearable=${item.clearable}></d2l-tag-list-item>`;
	});
}
function createTagList(opts) {
	const { clearable, shorter, style } = { clearable: false, shorter: false, ...opts };
	const items = shorter ? defaultItems.slice(4) : defaultItems;
	return html`
		<d2l-tag-list style="${ifDefined(style)}" description="A bunch of example tags" ?clearable="${clearable}">
			${renderTagListItems(items)}
		</d2l-tag-list>
	`;
}

describe('tag-list', () => {
	it('large page width', async() => {
		const elem = await fixture(createTagList(), { viewport });
		await expect(elem).to.be.golden();
	});

	it('clear button hidden', async() => {
		const elem = await fixture(createTagList({ shorter: true }), { viewport });
		await expect(elem).to.be.golden();
	});

	describe('tag list item style', () => {
		afterEach(() => {
			resetHasDisplayedKeyboardTooltip();
		});

		it('focus', async() => {
			const elem = await fixture(createTagList(), { viewport });
			sendKeys('press', 'Tab');
			await oneEvent(elem, 'd2l-tooltip-show');
			await expect(elem).to.be.golden({ allColorModes: true });
		});

		it('focus twice', async() => {
			const elem = await fixture(createTagList(), { viewport });
			sendKeys('press', 'Tab');
			await oneEvent(elem, 'd2l-tooltip-show');
			await clickAt(0, 0);
			await sendKeys('press', 'Tab');
			await expect(elem).to.be.golden();
		});

		it('hover', async() => {
			const elem = await fixture(createTagList(), { viewport });
			await hoverElem(elem.querySelector('d2l-tag-list-item'));
			await expect(elem).to.be.golden({ allColorModes: true });
		});

		it('focus and hover', async() => {
			const elem = await fixture(createTagList(), { viewport });
			sendKeys('press', 'Tab');
			await oneEvent(elem, 'd2l-tooltip-show');
			await hoverElem(elem.querySelector('d2l-tag-list-item'));
			await expect(elem).to.be.golden();
		});

		it('hover first elem long', async() => {
			const elem = await fixture(tagListFirstItemLong, { viewport });
			await hoverElem(elem.querySelector('d2l-tag-list-item'));
			await oneEvent(elem, 'd2l-tooltip-show');
			await expect(elem).to.be.golden();
		});

		it('hover then focus first elem long', async() => {
			const elem = await fixture(tagListFirstItemLong, { viewport });
			await hoverElem(elem.querySelector('d2l-tag-list-item'));
			await oneEvent(elem, 'd2l-tooltip-show');
			sendKeys('press', 'Tab');
			await oneEvent(elem, 'd2l-tooltip-show');
			await expect(elem).to.be.golden();
		});

		it('hover first elem description', async() => {
			const elem = await fixture(html`
					<d2l-tag-list description="A bunch of example tags">
							<d2l-tag-list-item text="Example Tag" class="vdiff-include" description="An item description"></d2l-tag-list-item>
							<d2l-tag-list-item text="Another Example Tag"></d2l-tag-list-item>
							<d2l-tag-list-item text="Example Tag 3" class="vdiff-include"></d2l-tag-list-item>
					</d2l-tag-list>
				`, { viewport });
			await hoverElem(elem.querySelector('d2l-tag-list-item'));
			await oneEvent(elem, 'd2l-tooltip-show');
			await expect(elem).to.be.golden();
		});

		it('focus first elem long', async() => {
			const elem = await fixture(tagListFirstItemLong, { viewport });
			sendKeys('press', 'Tab');
			await oneEvent(elem, 'd2l-tooltip-show');
			await expect(elem).to.be.golden();
		});
	});

	[980, 969, 601, 599, 440, 320].forEach((width) => {
		[true, false].forEach((clearable) => {
			describe(clearable ? 'clearable' : 'default', () => {

				let elem;
				beforeEach(async() => {
					elem = await fixture(createTagList({ style: `width: ${width}px;`, clearable }), { viewport });
				});

				it(`width ${width}`, async() => {
					await expect(elem).to.be.golden();
				});

				it(`width ${width} add items`, async() => {
					for (let i = 0; i < 2; i++) {
						const tag = document.createElement('d2l-tag-list-item');
						tag.text = 'Added New Item';
						elem.insertBefore(tag, elem.children[0]);
					}
					await elem.updateComplete;

					await nextFrame();
					await expect(elem).to.be.golden();
				});

				it(`width ${width} show more`, async() => {
					elem._toggleHiddenTagVisibility();
					await elem.updateComplete;

					await nextFrame();
					await expect(elem).to.be.golden();
				});
			});
		});
	});
	const clearableTagName = defineCE(class extends LitElement {
		static properties = {
			items: { state: true }
		};
		constructor() {
			super();
			this.items = [...defaultItems];
		}
		render() {
			return html`<d2l-tag-list
				description="A bunch of example tags"
				clearable
				@d2l-tag-list-clear=${this.#handleClearAll}
				@d2l-tag-list-item-clear=${this.#handleItemClear}>
				${renderTagListItems(this.items)}
			</d2l-tag-list>`;
		}

		#handleClearAll() {
			this.items = [];
		}
		#handleItemClear(e) {
			this.items = this.items.filter(i => i.key !== e.detail.key);
		}
	});

	describe('clearable behavior', () => {
		let elem, tagList;
		beforeEach(async() => {
			elem = await fixture(`<${clearableTagName}></${clearableTagName}>`, { viewport });
			tagList = elem.shadowRoot.querySelector('d2l-tag-list');
		});

		it('delete last visible item', async() => {
			await clickElem(tagList.children[4].shadowRoot.querySelector('d2l-button-icon'));
			await expect(tagList).to.be.golden();
		});

		it('delete first item', async() => {
			sendKeysElem(tagList, 'press', 'Delete');
			await oneEvent(tagList, 'd2l-tag-list-item-clear');
			await oneEvent(tagList, 'd2l-tooltip-show');
			await expect(tagList).to.be.golden();
		});

		it('click clear all', async() => {
			const button = tagList.shadowRoot.querySelector('d2l-button-subtle.d2l-tag-list-clear-button');
			clickElem(button);
			await oneEvent(tagList, 'd2l-tag-list-clear');
			await elem.updateComplete;
			await expect(tagList).to.be.golden();
		});
	});

	describe('interactive', () => {
		let elem;
		beforeEach(async() => {
			elem = await fixture(html`
				<div role="grid" style="width: 350px;">
					<d2l-tag-list description="A bunch of example tags" clearable>
						<d2l-tag-list-item text="Tag 1"></d2l-tag-list-item>
						<d2l-tag-list-item text="Tag 2"></d2l-tag-list-item>
						<d2l-tag-list-item text="Tag 3"></d2l-tag-list-item>
						<d2l-tag-list-item text="Tag 4"></d2l-tag-list-item>
					</d2l-tag-list>
				</div>
			`);
		});

		it('normal', async() => {
			await expect(elem).to.be.golden();
		});

		it('focus', async() => {
			await focusElem(elem.querySelector('d2l-tag-list'));
			await expect(elem).to.be.golden();
		});
	});
});
