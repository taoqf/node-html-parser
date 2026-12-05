const { parse } = require('@test/test-target');

describe('unclosed option and optgroup tags', function () {
	it('keeps every option when option end tags are omitted', function () {
		const root = parse('<select><option value=1>One\n<option value=2 selected>Two\n<option value=3>Three\n</select><p>after</p>');
		const options = root.querySelectorAll('option');
		options.map((o) => o.text.trim()).should.eql(['One', 'Two', 'Three']);
		options.forEach((o) => o.parentNode.tagName.should.eql('SELECT'));
		root.querySelector('p').parentNode.should.equal(root);
	});

	it('closes an open optgroup when the next one starts', function () {
		const root = parse('<select><optgroup label=A><option>a1<option>a2<optgroup label=B><option>b1</select>');
		root.querySelectorAll('optgroup').map((g) => g.getAttribute('label')).should.eql(['A', 'B']);
		root.querySelectorAll('optgroup')[0].querySelectorAll('option').map((o) => o.text).should.eql(['a1', 'a2']);
		root.querySelectorAll('optgroup')[1].querySelectorAll('option').map((o) => o.text).should.eql(['b1']);
	});
});
