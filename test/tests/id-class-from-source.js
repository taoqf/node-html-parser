const { parse } = require('@test/test-target');

// `id` and `classList` should read the same attribute that getAttribute() returns.
describe('id and classList of parsed elements', function () {
	it('ignores id= and class= inside another attribute value', function () {
		const root = parse('<div title="a id=x" data-x=" class=y z"></div>');
		const div = root.firstChild;
		div.id.should.eql('');
		div.classList.length.should.eql(0);
		div.structure.should.eql('div');
		root.toString().should.eql('<div title="a id=x" data-x=" class=y z"></div>');
	});
	it('uses the first of duplicate id and class attributes', function () {
		const div = parse('<div id="a" id="b" class="c" class="d"></div>').firstChild;
		div.id.should.eql('a');
		div.id.should.eql(div.getAttribute('id'));
		div.classList.value.should.eql(['c']);
	});
	it('decodes character references in id and class', function () {
		const root = parse('<div id="x&amp;y" class="a&lt;b c"></div>');
		const div = root.firstChild;
		div.id.should.eql('x&y');
		div.classList.value.should.eql(['a<b', 'c']);
		root.getElementById('x&y').should.equal(div);
		root.toString().should.eql('<div id="x&amp;y" class="a&lt;b c"></div>');
	});
	it('still reads unquoted and upper case id and class', function () {
		const div = parse('<div ID=a CLASS=\'b c\' title=x></div>').firstChild;
		div.id.should.eql('a');
		div.classList.value.should.eql(['b', 'c']);
	});
});
