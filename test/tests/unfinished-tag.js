const { parse, valid } = require('@test/test-target');

// HTML that was cut off can end inside a tag. Like in browsers, an unfinished start tag is dropped.
describe('input that ends inside a tag', function () {
	const cases = [
		['<p>One</p><img src="a.png" alt="A c', '<p>One</p>'],
		['<p>One</p><a href="/two" cla', '<p>One</p>'],
		['<p>One</p><a href=/two', '<p>One</p>'],
		['<p>One</p><br /', '<p>One</p>'],
		['<p>One</p><textarea name="t', '<p>One</p>'],
		['<p>One</p><svg viewBox="0 0', '<p>One</p>'],
		['<p>One</p><DIV\n', '<p>One</p>'],
		['if a <b and c', 'if a '],
		// An open element that the unfinished tag ends is still ended
		['<ul><li>One<li cla', '<ul><li>One</li></ul>'],
	];

	for (const [html, expected] of cases) {
		it(`drops the unfinished start tag in ${JSON.stringify(html)}`, function () {
			parse(html).toString().should.eql(expected);
			parse(html, { parseNoneClosedTags: true }).toString().should.eql(expected);
		});

		it(`valid() is false for ${JSON.stringify(html)}`, function () {
			valid(html).should.eql(false);
		});
	}

	it('keeps the text before the unfinished tag, with its range', function () {
		const root = parse('<p>One</p> two <a href="/thr');
		root.text.should.eql('One two ');
		root.lastChild.range.should.eql([10, 15]);
	});

	it('closes the element when its end tag is cut off after the name', function () {
		const html = '<p>One</p ';
		const root = parse(html);
		root.toString().should.eql('<p>One</p>');
		root.firstChild.range.should.eql([0, html.length]);
	});
});
