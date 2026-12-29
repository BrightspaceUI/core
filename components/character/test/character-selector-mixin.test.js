import { addRecentlyUsedChangeListener, addRecentlyUsedToLocalStorage, getRecentlyUsedFromLocalStorage, notifyRecentlyUsedChangeListeners, removeRecentlyUsedChangeListener } from '../character-selector-mixin.js';
import { clickElem, expect, fixture, focusElem, html, nextFrame, oneEvent, sendKeysElem } from '@brightspace-ui/testing';
import { createTestSelector, getActiveFocusable, getCharElemByIndex, getCharGroupElem, setActiveFocusable, storageKey } from './character-fixtures.js';

describe('CharacterSelectorMixin', () => {

	beforeEach(() => {
		localStorage.removeItem(storageKey);
	});

	describe('general', () => {

		it('renders labelled groups ', async() => {
			const elem = await fixture(createTestSelector());
			const groupElems = elem.shadowRoot.querySelectorAll('.char-group');
			[...groupElems].forEach(groupElem => {
				const labelId = groupElem.getAttribute('aria-labelledby');
				const labelElem = elem.shadowRoot.querySelector(`#${labelId}`);
				expect(groupElem.getAttribute('role')).to.equal('group');
				expect(labelElem).to.not.be.null;
			});
		});

		it('dispatches the d2l-test-selector-click event when character is clicked', async() => {
			const elem = await fixture(createTestSelector());
			const charToClick = getCharElemByIndex(elem, 'smileysEmotion', 0);
			clickElem(charToClick);
			const e = await oneEvent(elem, 'd2l-test-selector-click');
			expect(e.detail.char).to.equal(charToClick.dataset.key);
		});

	});

	describe('focus management', () => {

		it('initializes first character in each group as focusable', async() => {
			const elem = await fixture(createTestSelector());
			const groupElems = elem.shadowRoot.querySelectorAll('.char-group');
			expect(groupElems.length).to.be.greaterThan(0);

			[...groupElems].forEach(groupElem => {
				const charElems = groupElem.querySelectorAll('.char');
				expect(charElems.length).to.be.greaterThan(0);
				[...charElems].forEach((charElem, index) => {
					expect(charElem.getAttribute('tabindex')).to.equal(index === 0 ? '0' : '-1');
				});
			});
		});

		it('focuses the active focusable when moving focus into the character selector', async() => {
			const elem = await fixture(html`
				<div>
					<div tabindex="0">before</div>
					${createTestSelector()}
				</div>
			`);
			const initialElem = elem.querySelector('div[tabindex]');
			const selectorElem = elem.querySelector(':last-child');
			const groupKey = 'smileysEmotion';
			const expectedElem = getCharElemByIndex(selectorElem, groupKey, 1);

			await setActiveFocusable(selectorElem, groupKey, expectedElem.dataset.key);
			await focusElem(initialElem);

			await sendKeysElem(initialElem, 'press', 'Tab');
			expect(selectorElem.shadowRoot.activeElement).to.equal(expectedElem);
		});

		it('does not change the active focsuable when focus moves out of the character selector', async() => {
			const elem = await fixture(html`
				<div>
					${createTestSelector()}
					<div tabindex="0">after</div>
				</div>
			`);

			const expectedElem = elem.querySelector('div[tabindex]');
			const selectorElem = elem.querySelector(':first-child');
			const groupKey = 'peopleBody';
			const initialElem = getCharElemByIndex(selectorElem, groupKey, 2);

			await setActiveFocusable(selectorElem, groupKey, initialElem.dataset.key);
			await focusElem(initialElem);

			await sendKeysElem(initialElem, 'press', 'Tab');
			expect(getActiveFocusable(selectorElem, groupKey)).to.equal(initialElem.dataset.key);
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
				const elem = await fixture(createTestSelector(), { rtl });
				const groupKey = 'smileysEmotion';
				const groupElem = getCharGroupElem(elem, groupKey);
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

	describe('recently used', () => {

		it('adds a character to an empty list', () => {
			addRecentlyUsedToLocalStorage(storageKey, '😀');
			expect(getRecentlyUsedFromLocalStorage(storageKey)).to.deep.equal(['😀']);
		});

		it('moves an existing character to the beginning without duplicates', () => {
			localStorage.setItem(storageKey, JSON.stringify(['😀', '😃', '😄']));
			addRecentlyUsedToLocalStorage(storageKey, '😃');
			expect(getRecentlyUsedFromLocalStorage(storageKey)).to.deep.equal(['😃', '😀', '😄']);
		});

		it('limits the stored characters to 27', () => {
			for (let i = 1; i <= 28; i++) {
				addRecentlyUsedToLocalStorage(storageKey, `char${i}`);
			}
			const chars = getRecentlyUsedFromLocalStorage(storageKey);
			expect(chars).to.have.lengthOf(27);
			expect(chars[0]).to.equal('char28');
			expect(chars).to.not.include('char1');
		});

		it('adds to an empty list when stored data is invalid', () => {
			localStorage.setItem(storageKey, 'invalid json');
			addRecentlyUsedToLocalStorage(storageKey, '😀');
			expect(getRecentlyUsedFromLocalStorage(storageKey)).to.deep.equal(['😀']);
		});

		it('notifies listeners for a matching key', () => {
			let notificationCount = 0;
			const listener = () => notificationCount++;
			addRecentlyUsedChangeListener(storageKey, listener);

			notifyRecentlyUsedChangeListeners(storageKey);

			expect(notificationCount).to.equal(1);
			removeRecentlyUsedChangeListener(storageKey, listener);
		});

		it('does not notify listeners for a different key', () => {
			let notificationCount = 0;
			const listener = () => notificationCount++;
			addRecentlyUsedChangeListener(storageKey, listener);

			notifyRecentlyUsedChangeListeners('d2l-test-different-selector');

			expect(notificationCount).to.equal(0);
			removeRecentlyUsedChangeListener(storageKey, listener);
		});

		it('does not notify a removed listener', () => {
			let notificationCount = 0;
			const listener = () => notificationCount++;
			addRecentlyUsedChangeListener(storageKey, listener);
			removeRecentlyUsedChangeListener(storageKey, listener);

			notifyRecentlyUsedChangeListeners(storageKey);

			expect(notificationCount).to.equal(0);
		});

	});

});
