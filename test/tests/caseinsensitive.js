const { parse, valid } = require('@test/test-target');

// https://github.com/taoqf/node-html-parser/issues/75
describe('query should be case insensitive', function () {
	it('class should be case insensitive', function () {
		const root = parse('<dIv CLASS="a" data-KEY="val"></DiV>');
		root.querySelectorAll('.a').length.should.eql(1);
	});
	it('tagname name should be case insensitive', function () {
		const root = parse('<dIv CLASS="a" data-KEY="val"></DiV>');
		root.querySelectorAll('div').length.should.eql(1);
	});
	it('attribute name should be case insensitive', function () {
		const root = parse('<dIv CLASS="a" data-KEY="val"></DiV>');
		root.querySelectorAll('[data-key="val"]').length.should.eql(1);
	});
});

describe('closing tags should be ASCII case insensitive', function () {
	it('keeps following elements as siblings without changing opening tag spelling', function () {
		const input = '<Section>inside</SECTION><p>after</p>';
		valid(input).should.be.true();
		parse(input).outerHTML.should.equal('<Section>inside</Section><p>after</p>');
	});

	it('finds an ancestor with a different case when closing nested elements', function () {
		const input = '<Section><Span>inside</SECTION><p>after</p>';
		const options = { closeAllByClosing: true };
		valid(input, options).should.be.true();
		parse(input, options).outerHTML.should.equal('<Section><Span>inside</Span></Section><p>after</p>');
	});

	it('does not fold non-ASCII characters in custom tag names', function () {
		valid('<café>inside</CAFÉ>').should.be.false();
	});
});
