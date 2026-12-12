const { parse, valid } = require('@test/test-target');

// When an attribute name repeats, the first one wins, even if it has no value
// https://html.spec.whatwg.org/multipage/parsing.html#attribute-name-state
describe('duplicate attributes', function () {
	it('keeps a first attribute that has no value', function () {
		const div = parse('<div a a="x" b="" b="y"></div>').firstChild;
		div.getAttribute('a').should.eql('');
		div.getAttribute('b').should.eql('');
		div.hasAttribute('a').should.eql(true);
		div.attributes.should.eql({ a: '', b: '' });
		div.rawAttributes.should.eql({ a: null, b: '' });
	});

	it('reads the same id and class as id and classList', function () {
		const root = parse('<div id id="x" class class="y">t</div>');
		const div = root.firstChild;
		div.getAttribute('id').should.eql('');
		div.getAttribute('class').should.eql('');
		div.id.should.eql('');
		div.classList.length.should.eql(0);
		div.structure.should.eql('div\n  #text');
		should.equal(root.querySelector('#x'), null);
		should.equal(root.querySelector('.y'), null);
		should.equal(root.querySelector('[id=x]'), null);
		root.querySelector('div[class=""]').should.equal(div);
		div.clone().getAttribute('id').should.eql('');
		div.outerHTML.should.eql('<div id id="x" class class="y">t</div>');
		valid('<div id id="x" class class="y">t</div>').should.eql(true);
	});

	it('keeps the first of names that differ only in case', function () {
		const root = parse('<div ID="a" id="b" CLASS="c" class="d" Title="e" title="f" Data-X="g" data-x="h"></div>');
		const div = root.firstChild;
		div.getAttribute('id').should.eql('a');
		div.getAttribute('class').should.eql('c');
		div.getAttribute('title').should.eql('e');
		div.id.should.eql(div.getAttribute('id'));
		div.classList.value.should.eql(['c']);
		root.querySelector('#a').should.equal(div);
		root.querySelector('.c').should.equal(div);
		should.equal(root.querySelector('#b'), null);
		should.equal(root.querySelector('.d'), null);
		div.getAttribute('data-x').should.eql('g');
		should.equal(root.querySelector('[title=f]'), null);
		div.attributes.should.eql({ ID: 'a', CLASS: 'c', Title: 'e', 'Data-X': 'g' });
		div.setAttribute('lang', 'en');
		div.toString().should.eql('<div ID="a" CLASS="c" Title="e" Data-X="g" lang="en"></div>');
		const lower = parse('<div id="a" ID="b" a="c" A="d" z="e" Z="f"></div>').firstChild;
		lower.getAttribute('id').should.eql('a');
		lower.attributes.should.eql({ id: 'a', a: 'c', z: 'e' });
	});

	it('compares only ASCII letters without case', function () {
		const div = parse('<div \u00C9="1" \u00E9="2"></div>').firstChild;
		div.attributes.should.eql({ '\u00C9': '1', '\u00E9': '2' });
	});

	it('drops the later duplicate when the attributes are written back', function () {
		const div = parse('<div a a="x" class class="y"></div>').firstChild;
		div.toString().should.eql('<div a a="x" class class="y"></div>');
		div.setAttribute('title', 't');
		div.toString().should.eql('<div a class title="t"></div>');
		div.classList.length.should.eql(0);
		div.removeWhitespace();
		div.toString().should.eql('<div a class title="t"></div>');
		div.removeAttribute('a');
		div.hasAttribute('a').should.eql(false);
		div.toString().should.eql('<div class title="t"></div>');
	});

	it('keeps an empty first value of a decoded attribute', function () {
		const a = parse('<a href="" href="/x&amp;y">t</a>').firstChild;
		a.getAttribute('href').should.eql('');
		a.attributes.should.eql({ href: '' });
	});

	it('still keeps the first value when both have one', function () {
		const p = parse('<p a="1" a="2" a></p>').firstChild;
		p.getAttribute('a').should.eql('1');
		p.attributes.should.eql({ a: '1' });
	});
});
