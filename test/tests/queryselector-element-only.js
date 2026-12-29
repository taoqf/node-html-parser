const { parse } = require('@test/test-target');

describe('querySelector() only returns elements', function () {
	it('skips leading text for a universal selector', function () {
		const root = parse('hello<div id="a">x</div><span>y</span>');
		const found = root.querySelector('*');
		found.rawTagName.should.eql('div');
		found.nodeType.should.eql(1);
		// querySelectorAll already behaved this way
		root.querySelectorAll('*').map((el) => el.rawTagName).should.eql(['div', 'span']);
	});

	it('skips leading text for a negation selector', function () {
		const root = parse('hello<div>x</div><span>y</span>');
		root.querySelector(':not(div)').rawTagName.should.eql('span');
	});

	it('still finds elements after comments and nested text', function () {
		parse('<!--c--><p>hi</p>').querySelector('*').rawTagName.should.eql('p');
		parse('<div>text<b>bold</b></div>').querySelector('div *').rawTagName.should.eql('b');
	});

	it('still finds comment nodes by their tag name', function () {
			const root = parse('<div><!--c--></div>', { comment: true });
			root.querySelector('!--').text.should.eql('c');
		});

		it('returns null when there is no element', function () {
		(parse('just text').querySelector('*') === null).should.eql(true);
	});
});
