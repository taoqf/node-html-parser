const { parse } = require('@test/test-target');

// https://github.com/taoqf/node-html-parser/issues/377
describe('issue 377 unclosed comments', function () {
	it('runs a comment without an end to the end of the input', function () {
		const root = parse('<div>a<!--b<p>c</p></div>', { comment: true });
		root.toString().should.eql('<div>a<!--b<p>c</p></div>--></div>');
		const div = root.firstChild;
		div.childNodes.length.should.eql(2);
		div.lastChild.nodeType.should.eql(8);
		div.lastChild.rawText.should.eql('b<p>c</p></div>');
		div.lastChild.range.should.eql([6, 25]);
		root.querySelectorAll('p').length.should.eql(0);
	});

	it('drops the rest of the input when comments are not kept', function () {
		parse('a<!--b<p>c</p>').toString().should.eql('a');
		parse('<div><p>a</p><!--<p>b</p></div><p>c</p>').toString().should.eql('<div><p>a</p></div>');
	});

	it('drops the hyphens of an end that the input cuts off', function () {
		for (const [html, text] of [
			['<!--', ''],
			['<!---', ''],
			['<!----', ''],
			['<!--a-', 'a'],
			['<!--a--', 'a'],
			['<!--a--!', 'a'],
			['<!--a---', 'a-'],
			['<!--a-!', 'a-!'],
			['<!--a--x', 'a--x'],
		]) {
			const root = parse(`x${html}`, { comment: true });
			root.childNodes.length.should.eql(2);
			root.lastChild.rawText.should.eql(text);
		}
	});

	it('ends a comment at --!>', function () {
		const root = parse('<!--a--!>b<!--c-->', { comment: true });
		root.childNodes.map((n) => n.rawText).should.eql(['a', 'b', 'c']);
		root.childNodes.map((n) => n.range).should.eql([[0, 9], [9, 10], [10, 18]]);
		root.toString().should.eql('<!--a-->b<!--c-->');
		parse('<!--a--!!>b-->', { comment: true }).firstChild.rawText.should.eql('a--!!>b');
	});

	it('ends an empty comment at the > of <!--> and <!--->', function () {
		for (const open of ['<!-->', '<!--->']) {
			const root = parse(`${open}b<p>c</p>-->`, { comment: true });
			root.childNodes.map((n) => n.rawText).should.eql(['', 'b', 'c', '-->']);
			parse(`${open}b<p>c</p>`).toString().should.eql('b<p>c</p>');
		}
	});

	it('keeps closed comments as they were', function () {
		const html = '<p>a<!-- b --><!----><!--c--->d<!--<e>-->f</p>';
		const root = parse(html, { comment: true });
		root.toString().should.eql(html);
		root.firstChild.childNodes.map((n) => n.rawText).should.eql(['a', ' b ', '', 'c-', 'd', '<e>', 'f']);
	});

	it('ends each closed CDATA section at its own ]]>', function () {
		const root = parse('<![CDATA[a]]><p>b</p><![CDATA[c]]>');
		root.childNodes.map((n) => [n.nodeType, n.rawText]).should.eql([[3, '<![CDATA[a]]>'], [1, 'b'], [3, '<![CDATA[c]]>']]);
	});

	it('keeps the text of a CDATA section without an end', function () {
		const root = parse('a<![CDATA[b<p>c</p><![CDATA[d]]');
		root.toString().should.eql('a<![CDATA[b<p>c</p><![CDATA[d]]');
		root.childNodes.map((n) => n.rawText).should.eql(['a<![CDATA[b', 'c', '<![CDATA[d]]']);
		parse('<![CDATA[a]]>b<![CDATA[c').childNodes.map((n) => n.rawText).should.eql(['<![CDATA[a]]>', 'b<![CDATA[c']);
	});

	it('parses many unclosed comment or CDATA openers in linear time', function () {
		for (const opener of ['<!--', '<![CDATA[']) {
			const html = opener.repeat(100000);
			const start = Date.now();
			parse(html, { comment: true });
			(Date.now() - start).should.be.below(1000);
		}
	});
});
