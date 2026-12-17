import { clickElem, expect, fixture, oneEvent, runConstructor, waitUntil } from '@brightspace-ui/testing';
import { createEmojiSelector, getCharElemByIndex } from './character-fixtures.js';
import { getDocumentLocaleSettings } from '@brightspace-ui/intl/lib/common.js';

describe('d2l-emoji-selector', () => {

	describe('constructor', () => {

		it('should construct', () => {
			runConstructor('d2l-emoji-selector');
		});

	});

	describe('general', () => {

		it('dispatches the d2l-emoji-selector-click event when character is clicked', async() => {
			const elem = await fixture(createEmojiSelector());
			await waitUntil(() => elem._chars, 'Data was not loaded');
			await elem.updateComplete;

			const charToClick = getCharElemByIndex(elem, 'smileysEmotion', 0);
			clickElem(charToClick);

			const e = await oneEvent(elem, 'd2l-emoji-selector-click');
			expect(e.detail.char).to.equal(charToClick.dataset.key);
		});

	});

	describe('emoji data', () => {

		it('shares data and refreshes it once after data changes', async() => {

			const elem1 = await fixture(createEmojiSelector());
			const elem2 = await fixture(createEmojiSelector());
			await waitUntil(() => elem1._chars && elem2._chars, 'Data was not loaded');

			const original = elem1._chars;
			expect(elem2._chars).to.equal(original);

			document.dispatchEvent(new CustomEvent('document-emoji-data-change'));
			await waitUntil(() => elem1._chars !== original && elem2._chars !== original, 'Data was not refreshed');

			expect(elem2._chars).to.equal(elem1._chars);

			const elem3 = await fixture(createEmojiSelector());
			await waitUntil(() => elem3._chars, 'Data was not loaded');

			expect(elem3._chars).to.equal(elem1._chars);
		});

		it('updates shared emoji names when the language changes', async() => {
			const elem = await fixture(createEmojiSelector());
			await waitUntil(() => elem._chars, 'Data was not loaded');

			const original = elem._chars;
			const settings = getDocumentLocaleSettings();
			const originalLanguage = settings.language;
			const language = originalLanguage === 'en' ? 'fr' : 'en';
			const expectedName = 'visage rieur';

			try {
				settings.language = language;
				await waitUntil(() => elem._chars !== original && elem._chars[0].chars['😀'].name === expectedName, 'Emoji names were not updated');

				await elem.updateComplete;
				expect(getCharElemByIndex(elem, 'smileysEmotion', 0).title).to.equal(expectedName);
			} finally {
				const restored = oneEvent(document, 'document-emoji-data-change');
				settings.language = originalLanguage;
				await restored;
			}
		});

		it('refreshes data after reconnecting', async() => {
			const elem = await fixture(createEmojiSelector());
			await waitUntil(() => elem._chars, 'Data was not loaded');

			const original = elem._chars;
			const parent = elem.parentNode;

			elem.remove();
			document.dispatchEvent(new CustomEvent('document-emoji-data-change'));

			parent.appendChild(elem);
			await waitUntil(() => elem._chars !== original, 'Data was not refreshed');
		});

		it('loads keywords when requested', async() => {
			const elem1 = await fixture(createEmojiSelector());
			const elem2 = await fixture(createEmojiSelector());
			await waitUntil(() => elem1._chars && elem2._chars, 'Data was not loaded');

			await elem1._loadKeywords();
			await elem1.updateComplete;
			await elem2.updateComplete;

			const grinningFace = elem1._chars[0].chars['😀'];
			expect(grinningFace.keywords).to.be.an('array');
			expect(grinningFace.keywords).to.not.be.empty;

			expect(elem1._chars).to.equal(elem2._chars);
		});

	});

});
