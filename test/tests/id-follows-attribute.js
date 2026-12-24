const { parse } = require('@test/test-target');

describe('id after the id attribute is set', function () {
	function setup() {
		const root = parse('<p>no id</p><p id="a">text</p>');
		return { root, el: root.childNodes[1] };
	}
	it('is a string when a number is given', function () {
		const { root, el } = setup();
		el.setAttribute('id', 5);
		el.id.should.equal('5');
		root.getElementById('5').should.equal(el);
		el.id = 6;
		root.getElementById('6').should.equal(el);
		el.setAttributes({ id: 7 });
		root.getElementById('7').should.equal(el);
	});
	it('is decoded, as getAttribute() returns it', function () {
		const { root, el } = setup();
		el.setAttribute('id', 'x&amp;y');
		el.getAttribute('id').should.equal('x&y');
		el.id.should.equal('x&y');
		root.getElementById('x&y').should.equal(el);
		el.setAttributes({ id: 'z&amp;y' });
		root.getElementById('z&y').should.equal(el);
		parse(root.toString()).getElementById('z&y').rawText.should.equal('text');
	});
	it('is not found by an empty string', function () {
		const { root, el } = setup();
		(root.getElementById('') === null).should.be.true();
		el.removeAttribute('id');
		(root.getElementById('') === null).should.be.true();
	});
});
