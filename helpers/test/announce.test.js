import { announce } from '../announce.js';
import { expect } from '@brightspace-ui/testing';
import { useFakeTimers } from 'sinon';

describe('announce', () => {
	let clock;
	beforeEach(() => {
		clock = useFakeTimers();
	});

	afterEach(() => {
		clock.restore();
	});
	it('should work with announce plugin', () => {
		announce('test');
		expect('test').to.be.announced();
	});
	it('should clear announced messages after 10s', () => {
		announce('test');
		expect('test').to.be.announced();
		clock.tick(10000);
		expect('test').not.to.be.announced();
	});
});
