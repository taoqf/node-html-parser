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

describe('void elements should be case insensitive', function () {
	it('keeps the content that follows a void tag in mixed case', function () {
		const input = '<div>one<Br>two<Br>three</div><p>after</p>';
		valid(input).should.be.true();
		const root = parse(input);
		root.outerHTML.should.equal(input);
		root.firstChild.childNodes.length.should.equal(5);
	});

	it('keeps the elements that follow in the head', function () {
		const input = '<html><Head><Meta charset="utf-8"><Title>T</Title></Head><Body><p>hi</p></Body></html>';
		const root = parse(input);
		root.outerHTML.should.equal(input);
		root.querySelector('body').parentNode.should.equal(root.firstChild);
	});

	it('applies to custom void tags', function () {
		const input = '<div><MyIcon>text</div><myicon>end';
		parse(input, { voidTag: { tags: ['myIcon'] } }).outerHTML.should.equal(input);
	});

	it('matches every casing of a custom void tag, and no built-in one', function () {
		const options = { voidTag: { tags: ['myIcon', 'BR'] } };
		['myicon', 'MYICON', 'MyIcon', 'br', 'Br', 'bR', 'BR'].forEach(function (tag) {
			parse(`<${tag}>text`, options).childNodes.length.should.equal(2);
		});
		parse('<Img>text</Img>', options).childNodes.length.should.equal(1);
	});
});
