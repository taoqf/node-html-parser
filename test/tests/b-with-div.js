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
});
