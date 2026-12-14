const { parse } = require('@test/test-target');

// https://github.com/taoqf/node-html-parser/issues/369
describe('exchangeChild()', function () {
	it('updates the parent of both nodes', function () {
		const root = parse('<div><p>old</p></div>');
		const div = root.firstChild;
		const oldNode = div.firstChild;
		const newNode = parse('<ul></ul>').firstChild;
		div.exchangeChild(oldNode, newNode).should.equal(div);
		root.toString().should.eql('<div><ul></ul></div>');
		newNode.parentNode.should.equal(div);
		(oldNode.parentNode === null).should.eql(true);
	});
	it('keeps the tree searchable', function () {
		const root = parse('<div><p>old</p></div><span id="after"></span>');
		const div = root.firstChild;
		div.exchangeChild(div.firstChild, parse('<ul><li>new</li></ul>').firstChild);
		root.getElementsByTagName('li').length.should.eql(1);
		root.getElementsByTagName('span').length.should.eql(1);
		root.getElementById('after').tagName.should.eql('SPAN');
		root.querySelector('li').closest('div').should.equal(div);
	});
	it('moves a node that is already in the tree', function () {
		const root = parse('<div><i></i></div><p><b></b></p>');
		const div = root.firstChild;
		const b = root.querySelector('b');
		div.exchangeChild(div.firstChild, b);
		root.toString().should.eql('<div><b></b></div><p></p>');
		b.parentNode.should.equal(div);
	});
	it('moves a sibling', function () {
		const div = parse('<div><a></a><b></b><i></i></div>').firstChild;
		div.exchangeChild(div.childNodes[0], div.childNodes[2]);
		div.toString().should.eql('<div><i></i><b></b></div>');
	});
	it('replaces a node with one of its children', function () {
		const div = parse('<div><p><b>text</b></p></div>').firstChild;
		div.exchangeChild(div.firstChild, div.querySelector('b'));
		div.toString().should.eql('<div><b>text</b></div>');
	});
	it('accepts text nodes', function () {
		const div = parse('<div>old<p></p></div>').firstChild;
		const [text, p] = div.childNodes;
		div.exchangeChild(p, text);
		div.toString().should.eql('<div>old</div>');
		text.parentNode.should.equal(div);
	});
	it('changes nothing when the old node is not a child', function () {
		const root = parse('<div><i></i></div><p><b></b></p>');
		const b = root.querySelector('b');
		root.firstChild.exchangeChild(root.querySelector('p'), b);
		root.toString().should.eql('<div><i></i></div><p><b></b></p>');
		b.parentNode.should.equal(root.querySelector('p'));
	});
	it('changes nothing when both nodes are the same', function () {
		const div = parse('<div><i></i></div>').firstChild;
		const i = div.firstChild;
		div.exchangeChild(i, i);
		div.toString().should.eql('<div><i></i></div>');
		i.parentNode.should.equal(div);
	});
});
