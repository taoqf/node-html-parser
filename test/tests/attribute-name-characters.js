const { parse } = require('@test/test-target');

// An attribute name ends only at ASCII whitespace, `/`, `>` or `=`
// https://html.spec.whatwg.org/multipage/parsing.html#attribute-name-state
describe('attribute name characters', function () {
	it('rejects invalid names before changing any attributes', function () {
		const div = parse('<div id="a" class="c"></div>').firstChild;
		for (const name of ['', 'a b', 'a\tb', 'a\nb', 'a\rb', 'a\fb', 'a/b', 'a=b', 'a>b', 'a<b', 'a"b', "a'b", 'a\0b']) {
			(() => div.setAttribute(name, 'v')).should.throw(TypeError);
			(() => div.setAttributes({ id: 'b', [name]: 'null' })).should.throw(TypeError);
			div.attributes.should.eql({ id: 'a', class: 'c' });
			div.toString().should.eql('<div id="a" class="c"></div>');
		}
		div.setAttributes({ '*ngIf': 'a', 'data-é': '1' }).setAttribute('x:y', '2');
		div.getAttribute('x:y').should.eql('2');
		div.getAttribute('data-é').should.eql('1');
	});
	it('keeps every character of the name', function () {
		const html = '<div *ngIf="a" data-é="1" a+b="2" x{y}="3" %p="4" !x="5"></div>';
		const div = parse(html).firstChild;
		div.attributes.should.eql({
			'*ngIf': 'a',
			'data-é': '1',
			'a+b': '2',
			'x{y}': '3',
			'%p': '4',
			'!x': '5'
		});
		div.getAttribute('*ngIf').should.eql('a');
		div.getAttribute('a+b').should.eql('2');
		div.toString().should.eql(html);
	});

	it('keeps non-ASCII names', function () {
		const div = parse('<div 名前="1" 😀="2" data-ü="3"></div>').firstChild;
		div.getAttribute('名前').should.eql('1');
		div.getAttribute('😀').should.eql('2');
		div.getAttribute('data-ü').should.eql('3');
	});

	it('does not read class or id from the end of another name', function () {
		const root = parse('<div data-éclass="x" data-éid="y">t</div>');
		const div = root.firstChild;
		div.getAttribute('data-éclass').should.eql('x');
		div.getAttribute('data-éid').should.eql('y');
		div.hasAttribute('class').should.eql(false);
		div.hasAttribute('id').should.eql(false);
		div.classList.value.should.eql([]);
		div.id.should.eql('');
		should(root.querySelector('.x')).eql(null);
		should(root.querySelector('#y')).eql(null);
	});

	it('reads id and class only from the real attributes', function () {
		const div = parse('<div data-éclass="x" data-éid="y" id="z">t</div>').firstChild;
		div.id.should.eql('z');
		div.classList.value.should.eql([]);
	});

	it('keeps quotes and < inside a name', function () {
		const div = parse('<div a"b="1" a\'b="2" a<b="3" "c"></div>').firstChild;
		div.attributes.should.eql({ 'a"b': '1', "a'b": '2', 'a<b': '3', '"c"': '' });
	});

	it('ends a name only at ASCII whitespace or /', function () {
		const div = parse('<div a\u00A0b="1" c\u3000d="2" e\rf="3" g\fh="4" i\tj="5" k/l="6" / m="7"></div>').firstChild;
		div.attributes.should.eql({
			'a\u00A0b': '1',
			'c\u3000d': '2',
			e: '',
			f: '3',
			g: '',
			h: '4',
			i: '',
			j: '5',
			k: '',
			l: '6',
			m: '7'
		});
	});

	it('keeps a leading = in a name', function () {
		const div = parse('<div =x a="1"=y b=></div>').firstChild;
		div.attributes.should.eql({ '=x': '', a: '1', '=y': '', b: '' });
	});

	it('matches attribute selectors on these names', function () {
		const root = parse('<div data-é="1"></div><p *ngIf="a"></p>');
		root.querySelector('[data-é="1"]').tagName.should.eql('DIV');
		root.querySelector('[\\*ngIf]').tagName.should.eql('P');
	});

	it('keeps the other names when an attribute is set or removed', function () {
		const div = parse('<div *ngIf="a" data-é="1" a+b="2"></div>').firstChild;
		div.setAttribute('title', 't');
		div.toString().should.eql('<div *ngIf="a" data-é="1" a+b="2" title="t"></div>');
		div.removeAttribute('data-é');
		div.toString().should.eql('<div *ngIf="a" a+b="2" title="t"></div>');
	});

	it('reads id and class at parse time with the same name rules', function () {
		const div = parse('<div id=1 a\u00A0class="w" =class="x" a"class="y" a\u000bclass="z">t</div>').firstChild;
		div.id.should.eql('1');
		div.classList.value.should.eql([]);
		should(div.getAttribute('class')).eql(undefined);
	});

	it('reads a lone = as a name and a value after non-ASCII whitespace', function () {
		parse('<div ==x></div>').firstChild.attributes.should.eql({ '=': 'x' });
		parse('<div = a></div>').firstChild.attributes.should.eql({ '=': '', a: '' });
		parse('<input value=>').firstChild.attributes.should.eql({ value: '' });
		parse('<div a=\u00A0 b=c\u3000d></div>').firstChild.attributes.should.eql({ a: '\u00A0', b: 'c\u3000d' });
	});

	it('reads id and class at parse time with the same name and value rules', function () {
		[
			['<div id=1 a\tclass="x">t</div>', '1'],
			['<div id=1 a\nclass="x">t</div>', '1'],
			['<div id=1 a\fclass="x">t</div>', '1'],
			['<div id=1 a\rclass="x">t</div>', '1'],
			['<div id=1 a/class="x">t</div>', '1'],
			['<div id=1 a=  class="x">t</div>', '1'],
			['<div id=b c class="x">t</div>', 'b c'],
			['<div == id=1 class="x">t</div>', '']
		].forEach(function ([html, id]) {
			const div = parse(html).firstChild;
			div.id.should.eql(id);
			div.classList.value.should.eql(['x']);
		});
	});
});
