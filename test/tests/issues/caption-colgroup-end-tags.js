const { parse } = require('@test/test-target');

describe('unclosed caption, colgroup and thead tags', function () {
	it('keeps a colgroup whose end tag is omitted, and closes the table', function () {
		const root = parse('<table><colgroup><col><col><tbody><tr><td>1</td></tr></tbody></table><p>after</p>');
		root.toString().should.eql('<table><colgroup><col><col></colgroup><tbody><tr><td>1</td></tr></tbody></table><p>after</p>');
		root.querySelectorAll('table p').length.should.eql(0);
		root.querySelector('tbody').parentNode.tagName.should.eql('TABLE');
	});

	it('closes an open colgroup when a colgroup, thead or tr starts', function () {
		for (const next of ['<colgroup><col></colgroup>', '<thead><tr><th>a</th></tr></thead>', '<tr><td>a</td></tr>']) {
			parse(`<table><colgroup><col>${next}</table>`).toString().should.eql(`<table><colgroup><col></colgroup>${next}</table>`);
		}
	});

	it('closes an open caption when the next part of the table starts', function () {
		for (const next of ['<col>', '<colgroup><col></colgroup>', '<thead><tr><th>a</th></tr></thead>', '<tr><td>a</td></tr>']) {
			parse(`<table><caption>Sales${next}</table>`).toString().should.eql(`<table><caption>Sales</caption>${next}</table>`);
		}
	});

	it('closes an open caption, colgroup or thead at the end of the table', function () {
		parse('<table><caption>a</table>b').toString().should.eql('<table><caption>a</caption></table>b');
		parse('<table><colgroup><col></table>b').toString().should.eql('<table><colgroup><col></colgroup></table>b');
		parse('<table><thead><tr><th>a</table>b').toString().should.eql('<table><thead><tr><th>a</th></tr></thead></table>b');
	});

	it('keeps a table inside a caption', function () {
		const html = '<table><caption>a<table><tr><td>b</td></tr></table></caption><tr><td>c</td></tr></table>';
		parse(html).toString().should.eql(html);
	});

	it('handles upper case tag names', function () {
		const root = parse('<TABLE><CAPTION>a<COLGROUP><COL><TR><TD>b</TABLE>c');
		root.toString().should.eql('<TABLE><CAPTION>a</CAPTION><COLGROUP><COL></COLGROUP><TR><TD>b</TD></TR></TABLE>c');
	});

	it('ends the range of a colgroup at the next tag', function () {
		const html = '<table><colgroup><col><tr><td>1</td></tr></table>';
		html.slice(...parse(html).querySelector('colgroup').range).should.eql('<colgroup><col>');
	});
});
