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
		div.classList.replace('foo', 'qux');
		div.classList.value.should.eql(['qux', 'bar', 'baz']);
		div.getAttribute('class').should.eql('qux bar baz');
	});
	it('replace() with a class that is already present drops the duplicate', function () {
		const div = parse('<div class="a b c"></div>').firstChild;
		div.classList.replace('c', 'a');
		div.classList.value.should.eql(['a', 'b']);
		div.classList.replace('a', 'b');
		div.classList.value.should.eql(['b']);
	});
	it('replace() still adds the new class when the old one is missing', function () {
		const div = parse('<div class="foo"></div>').firstChild;
		div.classList.replace('missing', 'bar');
		div.classList.value.should.eql(['foo', 'bar']);
	});
	it('toggle() returns whether the class is present afterwards', function () {
		const div = parse('<div class="foo"></div>').firstChild;
		div.classList.toggle('foo').should.eql(false);
		div.classList.toggle('foo').should.eql(true);
		div.getAttribute('class').should.eql('foo');
	});
	it('toggle() with force only adds or only removes', function () {
		const div = parse('<div class="foo"></div>').firstChild;
		div.classList.toggle('foo', true).should.eql(true);
		div.classList.toggle('bar', true).should.eql(true);
		div.getAttribute('class').should.eql('foo bar');
		div.classList.toggle('baz', false).should.eql(false);
		div.classList.toggle('foo', false).should.eql(false);
		div.getAttribute('class').should.eql('bar');
	});
	it('add() and remove() take several class names', function () {
		const div = parse('<div class="foo"></div>').firstChild;
		div.classList.add('bar', 'baz', 'foo');
		div.classList.value.should.eql(['foo', 'bar', 'baz']);
		div.getAttribute('class').should.eql('foo bar baz');
		div.classList.remove('foo', 'baz', 'missing');
		div.classList.value.should.eql(['bar']);
		div.toString().should.eql('<div class="bar"></div>');
	});
	it('add() rejects an empty or spaced class name without changing the list', function () {
		const div = parse('<div class="foo"></div>').firstChild;
		(() => div.classList.add('')).should.throw();
		(() => div.classList.add('bar', 'b az')).should.throw();
		(() => div.classList.toggle('')).should.throw();
		div.classList.value.should.eql(['foo']);
		div.getAttribute('class').should.eql('foo');
	});
});
