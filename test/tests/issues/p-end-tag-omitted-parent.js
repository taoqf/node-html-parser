const { parse } = require('@test/test-target');

describe('unclosed p tags whose parent end tag is omitted too', function () {
	it('keeps the li when a list ends after its open p', function () {
		const root = parse('<ul><li><p>a</ul><p>b');
		root.toString().should.eql('<ul><li><p>a</p></li></ul><p>b</p>');
		root.querySelectorAll('ul > li > p').map((n) => n.text).should.eql(['a']);
		root.childNodes.map((n) => n.tagName).should.eql(['UL', 'P']);
	});

	it('keeps every li when each one ends with an open p', function () {
		const root = parse('<ol><li><p>one<li><p>two</ol>after');
		root.toString().should.eql('<ol><li><p>one</p></li><li><p>two</p></li></ol>after');
		root.querySelectorAll('ol > li').map((n) => n.text).should.eql(['one', 'two']);
		parse('<ol><li>a<p>b</ol>c').toString().should.eql('<ol><li>a<p>b</p></li></ol>c');
	});

	it('keeps the dd when a dl ends after its open p', function () {
		const root = parse('<dl><dt>term<dd><p>definition</dl><p>next');
		root.toString().should.eql('<dl><dt>term</dt><dd><p>definition</p></dd></dl><p>next</p>');
		root.querySelector('dd > p').text.should.eql('definition');
	});

	it('keeps the cell and row when a table section, row or table ends after an open p', function () {
		parse('<table><tbody><tr><td><p>a</tbody></table>b')
			.toString()
			.should.eql('<table><tbody><tr><td><p>a</p></td></tr></tbody></table>b');
		parse('<table><tr><th><p>a</tr></table>b').toString().should.eql('<table><tr><th><p>a</p></th></tr></table>b');
		const root = parse('<table><tr><td><p>a</table><p>b');
		root.toString().should.eql('<table><tr><td><p>a</p></td></tr></table><p>b</p>');
		root.querySelector('td > p').text.should.eql('a');
	});

	it('still ignores an end tag for an element that is not open', function () {
		parse('<ul><li><p>a</ol>b</ul>').toString().should.eql('<ul><li><p>ab</p></li></ul>');
		parse('<div><p>a</ol>b</div>').toString().should.eql('<div><p>ab</p></div>');
	});

	it('still ignores a list end tag inside a table cell', function () {
		parse('<ul><li><table><tr><td><p>a</ul>b</table></ul>')
			.toString()
			.should.eql('<ul><li><table><tr><td><p>ab</p></td></tr></table></li></ul>');
	});

	it('handles upper and mixed case tag names', function () {
		parse('<UL><LI><P>a</UL>b').toString().should.eql('<UL><LI><P>a</P></LI></UL>b');
		parse('<ul><Li><p>a</UL>b').toString().should.eql('<ul><Li><p>a</p></Li></ul>b');
		parse('<UL><LI><P>a</UL>b', { lowerCaseTagName: true }).toString().should.eql('<ul><li><p>a</p></li></ul>b');
	});
});
