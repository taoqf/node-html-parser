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
	// https://html.spec.whatwg.org/multipage/parsing.html#after-attribute-value-(quoted)-state
	it('reads id and class right after a quoted value', function () {
		const root = parse('<div a="x"class="y z" b=\'w\'id=v></div>');
		const div = root.firstChild;
		div.classList.value.should.eql(['y', 'z']);
		div.id.should.eql('v');
		div.rawAttributes.should.eql({ a: 'x', class: 'y z', b: 'w', id: 'v' });
		div.structure.should.eql('div#v.y.z');
		root.getElementById('v').should.equal(div);
		root.querySelector('#v.y').should.equal(div);
		div.clone().id.should.eql('v');
		div.clone().classList.value.should.eql(['y', 'z']);
		root.toString().should.eql('<div a="x"class="y z" b=\'w\'id=v></div>');
	});
	// https://html.spec.whatwg.org/multipage/parsing.html#self-closing-start-tag-state
	it('reads id and class after a slash that follows the tag name', function () {
		const root = parse('<div /id="a"/class=b></div>');
		const div = root.firstChild;
		div.id.should.eql('a');
		div.classList.value.should.eql(['b']);
		div.attributes.should.eql({ id: 'a', class: 'b' });
		root.getElementById('a').should.equal(div);
		root.toString().should.eql('<div /id="a"/class=b></div>');
	});
	it('reads id and class after a slash that follows an attribute name', function () {
		const root = parse('<div a/class="x"></div><p b/id=y></p>');
		const div = root.firstChild;
		div.classList.value.should.eql(['x']);
		root.querySelector('.x').should.equal(div);
		root.lastChild.id.should.eql('y');
		root.getElementById('y').should.equal(root.lastChild);
		root.toString().should.eql('<div a/class="x"></div><p b/id=y></p>');
	});
	it('keeps the other classes when classList changes after a quoted value', function () {
		const div = parse('<div a="x"class="y"></div>').firstChild;
		div.classList.add('z');
		div.getAttribute('class').should.eql('y z');
		div.toString().should.eql('<div a="x" class="y z"></div>');
	});
	it('still ignores id= and class= inside a value or after a no-break space', function () {
		const div = parse('<div title="x id=y" data-x=\'a class=b\' data-y="/id=c" data-z=\'"class=d\' e="f"\u00A0id=g></div>').firstChild;
		div.id.should.eql('');
		div.classList.value.should.eql([]);
		should(div.getAttribute('id')).eql(undefined);
		should(div.getAttribute('class')).eql(undefined);
	});
	it('agrees with getAttribute wherever a name starts', function () {
		[
			'<div a="x"id=y class=z></div>',
			'<div a=\'x\'class=y></div>',
			'<div a="x"/id=y></div>',
			'<div a/class=y></div>',
			'<div a="x"\'>id=y\'>t</div>',
			'<div a="x"\tid=y\nclass="z"></div>',
			'<div a="x"id = y></div>',
		].forEach((html) => {
			const div = parse(html).firstChild;
			div.id.should.eql(div.getAttribute('id') || '');
			div.classList.toString().should.eql(div.getAttribute('class') || '');
		});
	});
});
