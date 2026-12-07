const { parse } = require('@test/test-target');

describe('classList', function () {
	it('ignores whitespace around class names', function () {
		const div = parse('<div class="  foo   bar \n"></div>').firstChild;
		div.classList.length.should.eql(2);
		div.classList.value.should.eql(['foo', 'bar']);
		div.classList.contains('').should.eql(false);
		div.structure.should.eql('div.foo.bar');
	});
	it('is empty for a whitespace-only class attribute', function () {
		const div = parse('<div class=" "></div>').firstChild;
		div.classList.length.should.eql(0);
	});
	it('follows setAttribute("class")', function () {
		const div = parse('<div class="foo"></div>').firstChild;
		const list = div.classList;
		div.setAttribute('class', ' x  y ');
		list.value.should.eql(['x', 'y']);
		div.classList.add('z');
		div.getAttribute('class').should.eql('x y z');
	});
	it('follows removeAttribute("class")', function () {
		const div = parse('<div class="foo bar"></div>').firstChild;
		div.removeAttribute('class');
		div.classList.length.should.eql(0);
		div.classList.add('baz');
		div.toString().should.eql('<div class="baz"></div>');
	});
	it('follows setAttributes()', function () {
		const div = parse('<div class="foo"></div>').firstChild;
		div.setAttributes({ id: 'a', class: 'p q' });
		div.classList.value.should.eql(['p', 'q']);
		div.setAttributes({ id: 'b' });
		div.classList.length.should.eql(0);
	});
	it('replace() keeps the position of the replaced class', function () {
		const div = parse('<div class="foo bar baz"></div>').firstChild;
		div.classList.replace('foo', 'qux').should.eql(true);
		div.classList.value.should.eql(['qux', 'bar', 'baz']);
		div.getAttribute('class').should.eql('qux bar baz');
	});
	it('replace() does nothing when the old class is missing', function () {
		const div = parse('<div class="foo"></div>').firstChild;
		div.classList.replace('missing', 'bar').should.eql(false);
		div.classList.value.should.eql(['foo']);
		div.toString().should.eql('<div class="foo"></div>');
	});
	it('replace() with a class that is already present drops the duplicate', function () {
		const div = parse('<div class="a b c"></div>').firstChild;
		div.classList.replace('c', 'a').should.eql(true);
		div.classList.value.should.eql(['a', 'b']);
		div.classList.replace('a', 'b').should.eql(true);
		div.classList.value.should.eql(['b']);
	});
});
