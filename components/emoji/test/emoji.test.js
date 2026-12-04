import { clickElem, expect, fixture, html, nextFrame, oneEvent, runConstructor, sendKeysElem } from '@brightspace-ui/testing';
import { createEmojiSelector } from './emoji-fixtures.js';

describe('d2l-emoji-selector', () => {

	describe('constructor', () => {

		it('should construct', () => {
			runConstructor('d2l-emoji-selector');
		});

	});

	describe('general', () => {

		it('renders labelled groups ', async() => {
			const elem = await fixture(createEmojiSelector());
			const groupElems = elem.shadowRoot.querySelectorAll('.emoji-group');
			[...groupElems].forEach(groupElem => {
				const labelId = groupElem.getAttribute('aria-labelledby');
				const labelElem = elem.shadowRoot.querySelector(`#${labelId}`);
				expect(groupElem.getAttribute('role')).to.equal('group');
				expect(labelElem).to.not.be.null;
			});
		});

		it('dispatches the d2l-emoji-selector-click event when emoji is clicked', async() => {
			const elem = await fixture(createEmojiSelector());
			const emojiToClick = elem.shadowRoot.querySelector('.emoji');
			clickElem(emojiToClick);
			const e = await oneEvent(elem, 'd2l-emoji-selector-click');
			expect(e.detail.emoji).to.equal(emojiToClick.dataset.key);
		});

	});

	describe('focus management', () => {

		const setActiveFocusable = (elem, groupKey, emoji) => {
			elem._activeFocusables[groupKey] = emoji;
			elem.requestUpdate();
			return elem.updateComplete;
		};

		it('initializes first emoji in each group as focusable', async() => {
			const elem = await fixture(createEmojiSelector());
			const groupElems = elem.shadowRoot.querySelectorAll('.emoji-group');
			expect(groupElems.length).to.be.greaterThan(0);

			[...groupElems].forEach(groupElem => {
				const emojiElems = groupElem.querySelectorAll('.emoji');
				expect(emojiElems.length).to.be.greaterThan(0);
				[...emojiElems].forEach((emojiElem, index) => {
					expect(emojiElem.getAttribute('tabindex')).to.equal(index === 0 ? '0' : '-1');
				});
			});
		});

		it('focuses the active focusable when moving focus into the emoji selector', async() => {
			const elem = await fixture(html`
				<div>
					<div tabindex="0">before</div>
					${createEmojiSelector()}
				</div>
			`);
			const initialElem = elem.querySelector('div[tabindex]');
			const emojiSelector = elem.querySelector('d2l-emoji-selector');
			const groupKey = 'smileysAndEmotion';
			const groupElem = emojiSelector.shadowRoot.querySelector(`.emoji-group[data-key="${groupKey}"]`);
			const expectedElem = groupElem.children[1];

			await setActiveFocusable(emojiSelector, groupKey, expectedElem.dataset.key);
			await focusElem(initialElem);

			await sendKeysElem(initialElem, 'press', 'Tab');
			expect(emojiSelector.shadowRoot.activeElement).to.equal(expectedElem);
		});

		it('does not change the active focsuable when focus moves out of the emoji selector', async() => {
			const elem = await fixture(html`
				<div>
					${createEmojiSelector()}
					<div tabindex="0">after</div>
				</div>
			`);

			const expectedElem = elem.querySelector('div[tabindex]');
			const emojiSelector = elem.querySelector('d2l-emoji-selector');
			const groupKey = 'flags';
			const groupElem = emojiSelector.shadowRoot.querySelector(`.emoji-group[data-key="${groupKey}"]`);
			const initialElem = groupElem.children[2];

			await setActiveFocusable(emojiSelector, groupKey, initialElem.dataset.key);
			await focusElem(initialElem);

			await sendKeysElem(initialElem, 'press', 'Tab');
			expect(emojiSelector._activeFocusables[groupKey]).to.equal(initialElem.dataset.key);
			expect(document.activeElement).to.equal(expectedElem);
		});

		[
			{ name: 'right arrow moves focus next', initialIndex: 1, key: 'ArrowRight', expectedIndex: 2 },
			{ name: 'left arrow moves focus previous', initialIndex: 2, key: 'ArrowLeft', expectedIndex: 1 },
			{ name: 'right arrow wraps focus first', initialIndex: Number.POSITIVE_INFINITY, key: 'ArrowRight', expectedIndex: 0 },
			{ name: 'left arrow wraps focus last', initialIndex: 0, key: 'ArrowLeft', expectedIndex: Number.POSITIVE_INFINITY },
			{ name: 'home moves focus first', initialIndex: 2, key: 'Home', expectedIndex: 0 },
			{ name: 'end moves focus last', initialIndex: 1, key: 'End', expectedIndex: Number.POSITIVE_INFINITY },
			{ name: 'right arrow moves focus previous when rtl', rtl: true, initialIndex: 2, key: 'ArrowRight', expectedIndex: 1 },
			{ name: 'left arrow moves focus next when rtl', rtl: true, initialIndex: 1, key: 'ArrowLeft', expectedIndex: 2 },
			{ name: 'right arrow wraps focus last when rtl', rtl: true, initialIndex: 0, key: 'ArrowRight', expectedIndex: Number.POSITIVE_INFINITY },
			{ name: 'left arrow wraps focus first when rtl', rtl: true, initialIndex: Number.POSITIVE_INFINITY, key: 'ArrowLeft', expectedIndex: 0 },
			{ name: 'home moves focus first when rtl', rtl: true, initialIndex: 2, key: 'Home', expectedIndex: 0 },
			{ name: 'end moves focus last when rtl', rtl: true, initialIndex: 1, key: 'End', expectedIndex: Number.POSITIVE_INFINITY }
		].forEach(({ name, rtl, initialIndex, key, expectedIndex }) => {
			it(name, async() => {
				const elem = await fixture(createEmojiSelector(), { rtl });
				const groupKey = 'smileysAndEmotion';
				const groupElem = elem.shadowRoot.querySelector(`.emoji-group[data-key="${groupKey}"]`);
				const initialElem = initialIndex === Number.POSITIVE_INFINITY ? groupElem.lastElementChild : groupElem.children[initialIndex];
				const expectedElem = expectedIndex === Number.POSITIVE_INFINITY ? groupElem.lastElementChild : groupElem.children[expectedIndex];

				await setActiveFocusable(elem, groupKey, initialElem.dataset.key);
				expect(initialElem.getAttribute('tabindex')).to.equal('0');

				await sendKeysElem(initialElem, 'press', key);
				await nextFrame();
				expect(expectedElem.getAttribute('tabindex')).to.equal('0');
				expect(elem.shadowRoot.activeElement).to.equal(expectedElem);
			});
		});

	});

});
