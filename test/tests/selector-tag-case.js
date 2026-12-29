const { parse } = require('@test/test-target');

describe('tag names in selectors', function () {
	const svg = '<svg><defs><linearGradient id="a"><stop></stop></linearGradient></defs><clipPath id="b"></clipPath></svg>';

	it('finds SVG elements by their camelCase name', function () {
		const root = parse(svg);
		root.querySelector('linearGradient').id.should.eql('a');
		root.querySelectorAll('svg > clipPath, linearGradient').map((el) => el.id).should.eql(['a', 'b']);
		root.querySelector('stop').closest('linearGradient').id.should.eql('a');
		root.querySelector('#b').matches('clipPath').should.eql(true);
	});

	it('finds them when tag names are parsed in lower case', function () {
		parse(svg, { lowerCaseTagName: true }).querySelector('linearGradient').id.should.eql('a');
	});

	it('matches upper case selectors inside pseudo-classes', function () {
		const root = parse('<div><p>a</p><P>b</P><span>c</span></div>');
		root.querySelectorAll('DIV > P').length.should.eql(2);
		root.querySelectorAll('div > :not(P)').toString().should.eql('<span>c</span>');
		root.querySelectorAll('div:has(> SPAN)').length.should.eql(1);
	});

	it('still compares classes, ids and attribute values by case', function () {
		const root = parse('<p id="Id" class="Name" title="Text"></p>');
		root.querySelectorAll('P#Id.Name[title=Text]').length.should.eql(1);
		root.querySelectorAll('#id, .name, [title=text]').length.should.eql(0);
	});
});
