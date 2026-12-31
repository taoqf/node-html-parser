const { parse } = require('@test/test-target');

describe('siblings and removal on large documents', function () {
	const count = 50000;
	const html = `<div>${'<p>a</p>\n'.repeat(count)}</div>`;

	function walk(start, property) {
		let steps = 0;
		for (let node = start; node; node = node[property]) steps++;
		return steps;
	}

	it('walks over siblings in linear time', function () {
		const div = parse(html).firstChild;
		const start = Date.now();
		walk(div.firstChild, 'nextSibling').should.eql(count * 2);
		walk(div.lastChild, 'previousSibling').should.eql(count * 2);
		walk(div.firstElementChild, 'nextElementSibling').should.eql(count);
		walk(div.lastElementChild, 'previousElementSibling').should.eql(count);
		div.querySelectorAll('p + p').length.should.eql(count - 1);
		(Date.now() - start).should.be.below(1000);
	});

	it('finds the right sibling after childNodes has changed', function () {
		const ul = parse('<ul><li id="a"></li><li id="b"></li><li id="c"></li><li id="d"></li></ul>').firstChild;
		const [a, b, c, d] = ul.childNodes;
		c.nextSibling.should.equal(d);
		a.remove();
		c.nextSibling.should.equal(d);
		b.nextSibling.should.equal(c);
		ul.childNodes.reverse();
		d.nextSibling.should.equal(c);
		b.previousSibling.should.equal(c);
		ul.childNodes.splice(1, 1);
		d.nextSibling.should.equal(b);
		(b.nextSibling === null).should.be.true();
		(d.previousSibling === null).should.be.true();
	});

	it('can remove nodes while iterating over childNodes', function () {
		const ul = parse('<ul><li></li><li></li><li></li></ul>').firstChild;
		for (const child of ul.childNodes) child.remove();
		ul.childNodes.length.should.eql(0);
		const ol = parse('<ol><li></li><li></li><li></li></ol>').firstChild;
		for (const child of ol.childNodes) ol.removeChild(child);
		ol.childNodes.length.should.eql(0);
	});
});
