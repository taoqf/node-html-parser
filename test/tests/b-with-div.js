const { parse } = require('@test/test-target');

describe('div inside b', function () {
	it('keeps the div and the text after it inside b', function () {
		const root = parse('<b>x<div>y</div>z</b>');
		root.toString().should.eql('<b>x<div>y</div>z</b>');
		root.querySelector('b').text.should.eql('xyz');
		root.querySelector('div').parentNode.should.equal(root.querySelector('b'));
	});

	it('handles b like the other formatting elements', function () {
		for (const tag of ['b', 'B', 'i', 'strong', 'em', 'u', 'span']) {
			const html = `<${tag}>x<div>y</div>z</${tag}>`;
			parse(html).toString().should.eql(html);
		}
	});

	it('still closes an open b when the surrounding div ends', function () {
		parse('<div><b>x</div>y').toString().should.eql('<div><b>x</b></div>y');
	});

	it('ends an unclosed b with the element it is in', function () {
		const cases = {
			'<p><b>x</p><div>y</div>': '<p><b>x</b></p><div>y</div>',
			'<P><B>x</P><DIV>y</DIV>': '<P><B>x</B></P><DIV>y</DIV>',
			'<p><b>x</p>y': '<p><b>x</b></p>y',
			'<section><b>x</section><div>y</div>': '<section><b>x</b></section><div>y</div>',
			'<li><b>x</li><li><div>y</div></li>': '<li><b>x</b></li><li><div>y</div></li>',
		};
		for (const html of Object.keys(cases)) parse(html).toString().should.eql(cases[html]);
	});

	it('ends an open p before a div, also with an open b in it', function () {
		parse('<p><b>x<div>y</div>').toString().should.eql('<p><b>x</b></p><div>y</div>');
		parse('<p><b>x<div>y</div></b></p>').toString().should.eql('<p><b>x</b></p><div>y</div>');
		parse('<P><B>x<DIV>y</DIV>').toString().should.eql('<P><B>x</B></P><DIV>y</DIV>');
	});

	it('ends an unclosed p in a b, or b in a p, with the element around both', function () {
		const cases = {
			'a<li>b<b>c<p>d<div>ef</div>g<p>hijkl</li>m': 'a<li>b<b>c<p>d</p><div>ef</div>g<p>hijkl</p></b></li>m',
			'<li><b>c<p>d</li>m': '<li><b>c<p>d</p></b></li>m',
			'<LI><B>c<P>d</LI>m': '<LI><B>c<P>d</P></B></LI>m',
			'<section><p>a<b>b</section>c': '<section><p>a<b>b</b></p></section>c',
		};
		for (const html of Object.keys(cases)) parse(html).toString().should.eql(cases[html]);
	});

	it('builds the expected tree for a div and an unclosed p in an unclosed b', function () {
		const tree = (node) => node.childNodes.map((child) => child.nodeType === 3 ? child.rawText : [child.rawTagName, ...tree(child)]);
		tree(parse('a<li>b<b>c<p>d<div>ef</div>g<p>hijkl</li>m')).should.eql(
			['a', ['li', 'b', ['b', 'c', ['p', 'd'], ['div', 'ef'], 'g', ['p', 'hijkl']]], 'm']
		);
	});
});
