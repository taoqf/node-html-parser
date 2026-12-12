const { parse } = require('@test/test-target');

describe('unclosed p tags before center, dir, listing, plaintext, summary and xmp', function () {
	it('closes an open p when a center, dir, listing or summary starts', function () {
		for (const tag of ['center', 'dir', 'listing', 'summary']) {
			const root = parse(`<p>a<${tag}>b</${tag}>`);
			root.toString().should.eql(`<p>a</p><${tag}>b</${tag}>`);
			root.childNodes.map((n) => n.rawTagName).should.eql(['p', tag]);
			root.querySelector('p').text.should.eql('a');
		}
	});

	it('keeps the elements inside their container', function () {
		const root = parse('<div><p>a<center>b<p>c</center></div><details><p>d<summary>e</summary></details>');
		root.toString().should.eql('<div><p>a</p><center>b<p>c</p></center></div><details><p>d</p><summary>e</summary></details>');
		root.querySelectorAll('div > center').length.should.eql(1);
		root.querySelectorAll('details > summary').length.should.eql(1);
		root.querySelectorAll('p').map((n) => n.text).should.eql(['a', 'c', 'd']);
	});

	it('closes an open p when an xmp starts and keeps its content as text', function () {
		const root = parse('<p>a<xmp><b>x</b></p></xmp>c');
		root.toString().should.eql('<p>a</p><xmp><b>x</b></p></xmp>c');
		const xmp = root.querySelector('xmp');
		xmp.parentNode.should.equal(root);
		xmp.childNodes.length.should.eql(1);
		xmp.text.should.eql('<b>x</b></p>');
		root.querySelector('p').text.should.eql('a');
	});

	it('closes an open p when a plaintext starts and keeps the rest as text', function () {
		const root = parse('<p>a<plaintext><b>x</b></p>c');
		root.toString().should.eql('<p>a</p><plaintext><b>x</b></p>c</plaintext>');
		root.childNodes.map((n) => n.rawTagName).should.eql(['p', 'plaintext']);
		root.querySelector('plaintext').text.should.eql('<b>x</b></p>c');
		root.querySelector('p').text.should.eql('a');
	});

	it('handles upper and mixed case tag names', function () {
		parse('<P>a<CENTER>b</CENTER><P>c<XMP><i>d</i></XMP><P>e<SUMMARY>f</SUMMARY>')
			.toString()
			.should.eql('<P>a</P><CENTER>b</CENTER><P>c</P><XMP><i>d</i></XMP><P>e</P><SUMMARY>f</SUMMARY>');
		parse('<p>a<DIR>b</DIR><P>c<LISTING>d</LISTING><p>e<PLAINTEXT>f')
			.toString()
			.should.eql('<p>a</p><DIR>b</DIR><P>c</P><LISTING>d</LISTING><p>e</p><PLAINTEXT>f</PLAINTEXT>');
	});

	it('works with the lowerCaseTagName and blockTextElements options', function () {
		parse('<P>a<CENTER>b</CENTER>', { lowerCaseTagName: true }).toString().should.eql('<p>a</p><center>b</center>');
		const root = parse('<p>a<xmp><b>x</b></xmp>', { blockTextElements: {} });
		root.toString().should.eql('<p>a</p><xmp><b>x</b></xmp>');
		root.querySelector('xmp > b').text.should.eql('x');
	});
});
