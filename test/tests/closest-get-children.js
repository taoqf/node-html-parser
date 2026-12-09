const { parse } = require('@test/test-target');

describe('closest() with pseudo-classes that read children', function () {
	const html = '<main><ul><li><span>C</span><b></b></li></ul></main>';

	it('matches :empty on the starting element', function () {
		const root = parse(html);
		const b = root.querySelector('b');
		b.closest('b:empty').should.equal(b);
	});

	it('still finds ancestors', function () {
		const root = parse(html);
		const span = root.querySelector('span');
		span.closest('li').should.equal(root.querySelector('li'));
		span.closest('main').should.equal(root.querySelector('main'));
	});

	it('returns null when nothing matches', function () {
		const root = parse(html);
		const span = root.querySelector('span');
		(span.closest('.missing') === null).should.be.true();
	});
});
