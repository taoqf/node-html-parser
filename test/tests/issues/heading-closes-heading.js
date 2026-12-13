const { parse, valid } = require('@test/test-target');

describe('a heading start tag closes an open heading of any level', function () {
	it('closes an h1 when an h2 starts', function () {
		const root = parse('<h1>Title<h2>Sub</h2>');
		root.toString().should.eql('<h1>Title</h1><h2>Sub</h2>');
		root.childNodes.map((n) => n.tagName).should.eql(['H1', 'H2']);
		root.querySelector('h1').text.should.eql('Title');
		root.querySelectorAll('h1 > h2').length.should.eql(0);
		root.querySelectorAll('h1 + h2').length.should.eql(1);
		valid('<h1>Title<h2>Sub</h2>').should.eql(true);
	});

	it('keeps a heading that is left open at the end', function () {
		const root = parse('<h2>A<h3>B');
		root.toString().should.eql('<h2>A</h2><h3>B</h3>');
		root.querySelector('h3').text.should.eql('B');
	});

	it('closes a heading of every level', function () {
		for (let i = 1; i <= 6; i++) {
			for (let j = 1; j <= 6; j++) {
				for (const [a, b] of [
					[`h${i}`, `h${j}`],
					[`H${i}`, `H${j}`],
					[`h${i}`, `H${j}`],
					[`H${i}`, `h${j}`],
				]) {
					parse(`<${a}>a<${b}>b</${b}>`).toString().should.eql(`<${a}>a</${a}><${b}>b</${b}>`);
				}
			}
		}
	});

	it('closes an open p first, then the heading', function () {
		const root = parse('<h1>a<p>b<h2>c');
		root.toString().should.eql('<h1>a<p>b</p></h1><h2>c</h2>');
		root.querySelector('h1').text.should.eql('ab');
	});

	it('keeps the headings inside their container', function () {
		parse('<header><h1>Site<h2>Tagline</h2></header><main><h3>a<h4>b</h4></main>')
			.toString()
			.should.eql('<header><h1>Site</h1><h2>Tagline</h2></header><main><h3>a</h3><h4>b</h4></main>');
		parse('<ol><li><h2>a<h3>b</h3><li>c</ol>').toString().should.eql('<ol><li><h2>a</h2><h3>b</h3></li><li>c</li></ol>');
		parse('<table><tr><td><h4>a<h5>b</h5><td>c</table>')
			.toString()
			.should.eql('<table><tr><td><h4>a</h4><h5>b</h5></td><td>c</td></tr></table>');
		parse('<p>x<h1>a<h2>b</h2>').toString().should.eql('<p>x</p><h1>a</h1><h2>b</h2>');
	});

	it('leaves a heading open when an inline element is still open in it', function () {
		parse('<h1><b>a<h2>b</h2></b></h1>').toString().should.eql('<h1><b>a<h2>b</h2></b></h1>');
	});

	it('works with the lowerCaseTagName and comment options', function () {
		parse('<H1>a<H2>b</H2>', { lowerCaseTagName: true }).toString().should.eql('<h1>a</h1><h2>b</h2>');
		parse('<h1>a<!--c--><h2>b</h2>', { comment: true }).toString().should.eql('<h1>a<!--c--></h1><h2>b</h2>');
	});
});
