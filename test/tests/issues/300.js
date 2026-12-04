const { parse } = require('@test/test-target');

describe('issue 300', function () {
	it('keeps a line break before the first attribute', function () {
		const html = '<button\n   data-primary\n   class="a">Go</button>';
		parse(html).toString().should.eql(html);
	});
	it('keeps a tab before the first attribute of a void element', function () {
		const html = '<div\n\tid="a"><input\n\ttype="text"></div>';
		parse(html).toString().should.eql(html);
	});
	it('keeps the attribute text unchanged', function () {
		const root = parse('<p   title="t">z</p><p\n  title="t">z</p>');
		root.childNodes[0].rawAttrs.should.eql('  title="t"');
		root.childNodes[1].rawAttrs.should.eql('  title="t"');
		root.toString().should.eql('<p   title="t">z</p><p\n  title="t">z</p>');
	});
	it('uses a single space after the attributes are rewritten', function () {
		const root = parse('<button\n   data-primary>Go</button>');
		const button = root.firstChild;
		button.setAttribute('type', 'submit');
		button.toString().should.eql('<button data-primary type="submit">Go</button>');
		button.removeAttribute('type');
		button.toString().should.eql('<button data-primary>Go</button>');
	});
});
