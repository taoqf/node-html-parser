const { parse } = require('@test/test-target');

describe('replaceWith() and set_content() with nodes that are already in the tree', function () {
	describe('replaceWith()', function () {
		it('moves a node from another parent', function () {
			const root = parse('<div><i></i></div><p><b>x</b></p>');
			const b = root.querySelector('b');
			root.querySelector('i').replaceWith(b);
			root.toString().should.eql('<div><b>x</b></div><p></p>');
			b.parentNode.should.equal(root.firstChild);
		});
		it('moves siblings from either side', function () {
			const div = parse('<div><a></a><b></b><i></i><u></u></div>').firstChild;
			const [a, b, i] = div.childNodes;
			b.replaceWith(i, a);
			div.toString().should.eql('<div><i></i><a></a><u></u></div>');
			(b.parentNode === null).should.eql(true);
		});
		it('unwraps an element and leaves it empty', function () {
			const div = parse('<div><p>one <b>two</b></p></div>').firstChild;
			const p = div.firstChild;
			p.replaceWith(...p.childNodes);
			div.toString().should.eql('<div>one <b>two</b></div>');
			p.toString().should.eql('<p></p>');
		});
		it('keeps the element when it is one of the new nodes', function () {
			const div = parse('<div><a></a><b></b></div>').firstChild;
			const a = div.firstChild;
			a.replaceWith('<u></u>', a);
			div.toString().should.eql('<div><u></u><a></a><b></b></div>');
			a.parentNode.should.equal(div);
		});
	});

	describe('set_content()', function () {
		it('moves a node from another parent', function () {
			const root = parse('<div>old</div><p><b>x</b></p>');
			const b = root.querySelector('b');
			root.firstChild.set_content(b);
			root.toString().should.eql('<div><b>x</b></div><p></p>');
			b.parentNode.should.equal(root.firstChild);
		});
		it('moves all children of another element', function () {
			const root = parse('<div></div><p>one <b>two</b></p>');
			const [div, p] = root.childNodes;
			div.set_content(p.childNodes);
			root.toString().should.eql('<div>one <b>two</b></div><p></p>');
			p.append('new');
			root.toString().should.eql('<div>one <b>two</b></div><p>new</p>');
		});
		it('reorders its own children', function () {
			const div = parse('<div><a></a><b></b><i></i></div>').firstChild;
			const [a, b, i] = div.childNodes;
			div.set_content([i, a]);
			div.toString().should.eql('<div><i></i><a></a></div>');
			i.parentNode.should.equal(div);
			(b.parentNode === null).should.eql(true);
		});
	});
});
