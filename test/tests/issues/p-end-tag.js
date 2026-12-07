const { parse } = require('@test/test-target');

describe('unclosed p tags', function () {
	it('closes an open p before a heading, list or section', function () {
		const root = parse('<article><p>Intro text<h2>Details</h2><p>Body<ul><li>one<li>two</ul><p>End<section>More</section></article>');
		root.querySelectorAll('p')
			.map((p) => p.text)
			.should.eql(['Intro text', 'Body', 'End']);
		root.querySelectorAll('article > h2').length.should.eql(1);
		root.querySelectorAll('article > ul').length.should.eql(1);
		root.querySelectorAll('article > section').length.should.eql(1);
	});

	it('still nests inline elements in an open p', function () {
		const root = parse('<div><p>Some <b>bold</b> and <span>span</span> text</div>');
		root.querySelector('p').text.should.eql('Some bold and span text');
	});
});
