import '../../button/button.js';
import '../tab.js';
import '../tabs.js';
import '../tab-panel.js';
import { html } from '@brightspace-ui/testing';

export const tabsFixtures = {
	actionSlotBasic: html`
		<d2l-tabs>
			<d2l-tab id="all" text="All" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="all" slot="panels">Tab content for All</d2l-tab-panel>
			<d2l-tab id="biology" text="Biology" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="biology" slot="panels">Tab content for Biology</d2l-tab-panel>
			<d2l-button slot="ext">Search</d2l-button>
		</d2l-tabs>
	`,
	actionSlotOverflow: html`
		<d2l-tabs>
			<d2l-tab id="all" text="All" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="all" slot="panels">Tab content for All</d2l-tab-panel>
			<d2l-tab id="biology" text="Biology" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="biology" slot="panels">Tab content for Biology</d2l-tab-panel>
			<d2l-tab id="chemistry" text="Chemistry" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="chemistry" slot="panels">Tab content for Chemistry</d2l-tab-panel>
			<d2l-button slot="ext">Search</d2l-button>
		</d2l-tabs>
	`,
	ellipsis: html`
		<d2l-tabs>
			<d2l-tab id="all" text="All" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="all" slot="panels">Tab content for All</d2l-tab-panel>
			<d2l-tab id="earth" text="Earth &amp; Planetary Sciences" slot="tabs" selected></d2l-tab>
			<d2l-tab-panel labelled-by="earth" slot="panels">Tab content for Earth &amp; Planetary Sciences</d2l-tab-panel>
			<d2l-tab id="chemistry" text="Chemistry" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="chemistry" slot="panels">Tab content for Chemistry</d2l-tab-panel>
		</d2l-tabs>
	`,
	hiddenOne: html`
		<d2l-tabs>
			<d2l-tab id="all" text="All" slot="tabs" hidden></d2l-tab>
			<d2l-tab-panel labelled-by="all" slot="panels">Tab content for All</d2l-tab-panel>
			<d2l-tab id="biology" text="Biology" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="biology" slot="panels">Tab content for Biology</d2l-tab-panel>
			<d2l-tab id="chemistry" text="Chemistry" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="chemistry" slot="panels">Tab content for Chemistry</d2l-tab-panel>
		</d2l-tabs>
	`,
	hiddenAll: html`
		<d2l-tabs>
			<d2l-tab id="all" text="All" slot="tabs" hidden></d2l-tab>
			<d2l-tab-panel labelled-by="all" slot="panels">Tab content for All</d2l-tab-panel>
			<d2l-tab id="biology" text="Biology" slot="tabs" hidden></d2l-tab>
			<d2l-tab-panel labelled-by="biology" slot="panels">Tab content for Biology</d2l-tab-panel>
			<d2l-tab id="chemistry" text="Chemistry" slot="tabs" hidden></d2l-tab>
			<d2l-tab-panel labelled-by="chemistry" slot="panels">Tab content for Chemistry</d2l-tab-panel>
		</d2l-tabs>
	`,
	maxToShow: html`
		<d2l-tabs max-to-show="2">
			<d2l-tab id="all" text="All" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="all" slot="panels">Tab content for All</d2l-tab-panel>
			<d2l-tab id="biology" text="Biology" slot="tabs" selected></d2l-tab>
			<d2l-tab-panel labelled-by="biology" slot="panels">Tab content for Biology</d2l-tab-panel>
			<d2l-tab id="chemistry" text="Chemistry" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="chemistry" slot="panels">Tab content for Chemistry</d2l-tab-panel>
		</d2l-tabs>
	`,
	noPadding: html`
		<d2l-tabs>
			<d2l-tab id="all" text="All" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="all" slot="panels" no-padding style="background-color: orange;">Tab content for All</d2l-tab-panel>
			<d2l-tab id="biology" text="Biology" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="biology" slot="panels">Tab content for Biology</d2l-tab-panel>
		</d2l-tabs>
	`,
	oneTab: html`
		<d2l-tabs>
			<d2l-tab id="all" text="All" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="all" slot="panels">Tab content for All</d2l-tab-panel>
		</d2l-tabs>
	`,
	panelSelected: html`
		<d2l-tabs>
			<d2l-tab id="all" text="All" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="all" slot="panels">Tab content for All</d2l-tab-panel>
			<d2l-tab id="biology" text="Biology" slot="tabs" selected></d2l-tab>
			<d2l-tab-panel labelled-by="biology" slot="panels">Tab content for Biology</d2l-tab-panel>
			<d2l-tab id="chemistry" text="Chemistry" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="chemistry" slot="panels">Tab content for Chemistry</d2l-tab-panel>
		</d2l-tabs>
	`,
	panelSelectedNone: html`
		<d2l-tabs>
			<d2l-tab id="all" text="All" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="all" slot="panels">Tab content for All</d2l-tab-panel>
			<d2l-tab id="biology" text="Biology" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="biology" slot="panels">Tab content for Biology</d2l-tab-panel>
			<d2l-tab id="chemistry" text="Chemistry" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="chemistry" slot="panels">Tab content for Chemistry</d2l-tab-panel>
		</d2l-tabs>
	`,
	skeletonSetOnEachTab: html`
		<d2l-tabs skeleton>
			<d2l-tab id="all" text="All" slot="tabs" skeleton></d2l-tab>
			<d2l-tab-panel labelled-by="all" slot="panels">Tab content for All</d2l-tab-panel>
			<d2l-tab id="biology" text="Biology" slot="tabs" skeleton></d2l-tab>
			<d2l-tab-panel labelled-by="biology" slot="panels">Tab content for Biology</d2l-tab-panel>
			<d2l-tab id="physics" text="Physics" slot="tabs" skeleton></d2l-tab>
			<d2l-tab-panel labelled-by="physics" slot="panels">Tab content for Physics</d2l-tab-panel>
			<d2l-tab id="chemistry" text="Chemistry" slot="tabs" skeleton></d2l-tab>
			<d2l-tab-panel labelled-by="chemistry" slot="panels">Tab content for Chemistry</d2l-tab-panel>
		</d2l-tabs>
	`,
	skeletonSetOnEachTabNoText: html`
		<d2l-tabs skeleton>
			<d2l-tab id="all" text="All" slot="tabs" skeleton></d2l-tab>
			<d2l-tab-panel labelled-by="all" slot="panels">Tab content for All</d2l-tab-panel>
			<d2l-tab id="biology" slot="tabs" skeleton></d2l-tab>
			<d2l-tab-panel labelled-by="biology" slot="panels">Tab content for Biology</d2l-tab-panel>
			<d2l-tab id="physics" text="Physics" slot="tabs" skeleton></d2l-tab>
			<d2l-tab-panel labelled-by="physics" slot="panels">Tab content for Physics</d2l-tab-panel>
			<d2l-tab id="chemistry" text="Chemistry" slot="tabs" skeleton></d2l-tab>
			<d2l-tab-panel labelled-by="chemistry" slot="panels">Tab content for Chemistry</d2l-tab-panel>
		</d2l-tabs>
	`,
	sticky: html`
		<d2l-tabs sticky>
			<d2l-tab id="all" text="All" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="all" slot="panels">
				${Array.from({ length: 20 }, (_, index) => html`<p id="p${index}">Paragraph ${index + 1}</p>`)}
			</d2l-tab-panel>
			<d2l-tab id="biology" text="Biology" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="biology" slot="panels">Tab content for Biology</d2l-tab-panel>
			<d2l-tab id="chemistry" text="Chemistry" slot="tabs"></d2l-tab>
			<d2l-tab-panel labelled-by="chemistry" slot="panels">Tab content for Chemistry</d2l-tab-panel>
		</d2l-tabs>
	`,
};
