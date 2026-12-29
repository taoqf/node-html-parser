const { parse } = require('@test/test-target');

// https://github.com/taoqf/node-html-parser/issues/185
describe('clone elememt', function () {
	it('clone html element', function () {
		const root = parse('<div foo><bar>text</bar></div>');
		const div = root.firstChild;
		const newel = div.clone();
		newel.toString().should.eql('<div foo><bar>text</bar></div>');
	});
	it('clone text element', function () {
		const root = parse('<div foo>txt</div>');
		const txt = root.firstChild.firstChild;
		const newel = txt.clone();
		newel.toString().should.eql('txt');
	});
	it('clone comment element', function () {
		const root = parse('<div foo><!== comment ==></div>');
		const comment = root.firstChild.firstChild;
		const newel = comment.clone();
		newel.toString().should.eql('<!== comment ==>');
	});
	it('clone root element', function () {
		const root = parse('<!DOCTYPE html>\n<ul><li>one</li></ul>text<p>two</p>');
		const newroot = root.clone();
		newroot.toString().should.eql('<!DOCTYPE html>\n<ul><li>one</li></ul>text<p>two</p>');
		newroot.querySelector('p').remove();
		root.querySelectorAll('p').length.should.eql(1);
	});
	it('clone root element without children', function () {
		parse('').clone().toString().should.eql('');
	});
	it('keeps an element that the parser would move out of its parent', function () {
		const p = parse('<p>before</p>').firstChild;
		p.appendChild(parse('<div>note</div>').firstChild);
		p.clone().toString().should.eql('<p>before<div>note</div></p>');
	});
	it('keeps elements that were set in a pre', function () {
		const pre = parse('<pre>code</pre>').firstChild;
		pre.innerHTML = '<b>code</b>';
		pre.clone().querySelector('b').text.should.eql('code');
	});
	it('keeps a comment that was added without the comment option', function () {
		const div = parse('<div></div>').firstChild;
		div.appendChild(parse('<!--note-->', { comment: true }).firstChild);
		div.clone().toString().should.eql('<div><!--note--></div>');
	});
	it('copies attributes, id and classes, and shares nothing with the original', function () {
		const div = parse('<div\n\tID=a class="b c" data-x="1 &amp; 2"><i class="d">x</i></div>').firstChild;
		const copy = div.clone();
		copy.toString().should.eql(div.toString());
		copy.id.should.eql('a');
		copy.classList.value.should.eql(['b', 'c']);
		copy.getAttribute('data-x').should.eql('1 & 2');
		(copy.parentNode === null).should.eql(true);
		(copy.firstChild.parentNode === copy).should.eql(true);

		copy.id = 'z';
		copy.classList.add('e');
		copy.firstChild.classList.remove('d');
		copy.firstChild.textContent = 'y';
		div.toString().should.eql('<div\n\tID=a class="b c" data-x="1 &amp; 2"><i class="d">x</i></div>');
		div.id.should.eql('a');
		div.classList.value.should.eql(['b', 'c']);
	});
	it('clones deeply nested elements', function () {
		const depth = 20000;
		const html = '<div>'.repeat(depth) + '</div>'.repeat(depth);
		parse(html).firstChild.clone().toString().should.eql(html);
	});
});
