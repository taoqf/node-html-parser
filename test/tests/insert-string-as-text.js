const { parse } = require('@test/test-target');

describe('strings given to append(), prepend(), before() and after()', function () {
	const text = 'a < b & <b>c</b>';
	const escaped = 'a &lt; b &amp; &lt;b&gt;c&lt;/b&gt;';

	it('append() and prepend() insert a string as text', function () {
		const div = parse('<div><i>x</i></div>').firstChild;
		div.append(text);
		div.toString().should.eql(`<div><i>x</i>${escaped}</div>`);
		div.lastChild.text.should.eql(text);
		div.prepend(text);
		div.toString().should.eql(`<div>${escaped}<i>x</i>${escaped}</div>`);
		div.firstChild.text.should.eql(text);
	});
	it('before() and after() insert a string as text', function () {
		const root = parse('<i>x</i>');
		root.firstChild.before(text);
		root.lastChild.after(text);
		root.toString().should.eql(`${escaped}<i>x</i>${escaped}`);
		root.text.should.eql(`${text}x${text}`);
	});
	it('gives the same text after parsing the output again', function () {
		const div = parse('<div></div>').firstChild;
		div.append('&copy; <br>');
		div.text.should.eql('&copy; <br>');
		parse(div.toString()).text.should.eql('&copy; <br>');
	});
	it('does not change text without special characters', function () {
		const div = parse('<div></div>').firstChild;
		div.append('don\'t "é" 日本 😀');
		div.toString().should.eql('<div>don\'t "é" 日本 😀</div>');
	});
	it('keeps a string in script and style as it is', function () {
		for (const tag of ['script', 'style']) {
			const el = parse(`<${tag}>x</${tag}>`).firstChild;
			el.append('a > b && "c"');
			el.prepend('1 < 2;');
			el.toString().should.eql(`<${tag}>1 < 2;xa > b && "c"</${tag}>`);
			el.innerHTML = 'a > b && "c"';
			el.toString().should.eql(`<${tag}>a > b && "c"</${tag}>`);
		}
	});
	it('still inserts nodes and insertAdjacentHTML() content as markup', function () {
		const div = parse('<div></div>').firstChild;
		div.append(parse('<b>1 &amp; 2</b>').firstChild);
		div.insertAdjacentHTML('beforeend', '<i>3 &lt; 4</i>');
		div.toString().should.eql('<div><b>1 &amp; 2</b><i>3 &lt; 4</i></div>');
	});
});
