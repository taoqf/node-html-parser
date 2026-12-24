const { parse } = require('@test/test-target');

describe('before() and after() with the element itself', function () {
	function setup() {
		const root = parse('<a></a><b></b><i></i><u></u>');
		return { root, a: root.childNodes[0], b: root.childNodes[1], i: root.childNodes[2], u: root.childNodes[3] };
	}
	it('keeps the element in place', function () {
		const { root, i } = setup();
		i.before(i);
		root.toString().should.eql('<a></a><b></b><i></i><u></u>');
		i.after(i);
		root.toString().should.eql('<a></a><b></b><i></i><u></u>');
		i.parentNode.should.equal(root);
	});
	it('puts the other nodes around the element', function () {
		const { root, i } = setup();
		i.before('x', i);
		root.toString().should.eql('<a></a><b></b>x<i></i><u></u>');
		i.after(i, 'y');
		root.toString().should.eql('<a></a><b></b>x<i></i>y<u></u>');
	});
	it('moves siblings given together with the element', function () {
		let { root, a, i, u } = setup();
		i.before(u, i);
		root.toString().should.eql('<a></a><b></b><u></u><i></i>');
		({ root, a, i, u } = setup());
		i.after(i, a);
		root.toString().should.eql('<b></b><i></i><a></a><u></u>');
	});
	it('works on the first and on the last child', function () {
		const { root, a, b, u } = setup();
		a.before(b, a);
		root.toString().should.eql('<b></b><a></a><i></i><u></u>');
		u.after(u, a);
		root.toString().should.eql('<b></b><i></i><u></u><a></a>');
	});
	it('throws for a missing node instead of looking past the last child', function () {
		const { u } = setup();
		(() => u.after(undefined)).should.throw(TypeError);
		(() => u.before(u, undefined)).should.throw(TypeError);
	});
	it('still moves a sibling next to the element', function () {
		const { root, a, b, u } = setup();
		b.before(u);
		root.toString().should.eql('<a></a><u></u><b></b><i></i>');
		b.after(a);
		root.toString().should.eql('<u></u><b></b><a></a><i></i>');
		b.after(a);
		root.toString().should.eql('<u></u><b></b><a></a><i></i>');
	});
});
