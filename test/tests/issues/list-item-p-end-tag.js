const { parse } = require('@test/test-target');

describe('unclosed p tags before li, dt and dd', function () {
	it('keeps an li whose p is left open before the next li', function () {
		const root = parse('<ul><li><p>a<li>b</ul>');
		root.toString().should.eql('<ul><li><p>a</p></li><li>b</li></ul>');
		root.querySelectorAll('ul > li').map((n) => n.text).should.eql(['a', 'b']);
		root.querySelector('p').parentNode.tagName.should.eql('LI');
	});

	it('closes a p that follows text in an li', function () {
		const root = parse('<ul><li>One<p>more<li>Two</ul><p>After');
		root.toString().should.eql('<ul><li>One<p>more</p></li><li>Two</li></ul><p>After</p>');
		root.querySelectorAll('li').map((n) => n.text).should.eql(['Onemore', 'Two']);
		root.querySelectorAll('p').map((n) => n.text).should.eql(['more', 'After']);
	});

	it('keeps every li when each one has an open p', function () {
		const root = parse('<ol><li><p>one<li><p>two<li>three</ol>');
		root.toString().should.eql('<ol><li><p>one</p></li><li><p>two</p></li><li>three</li></ol>');
		root.querySelectorAll('ol > li > p').map((n) => n.text).should.eql(['one', 'two']);
	});

	it('closes an open p when an li starts outside a list', function () {
		const root = parse('<div><p>a<li>b</li></div>');
		root.toString().should.eql('<div><p>a</p><li>b</li></div>');
		root.querySelector('li').parentNode.tagName.should.eql('DIV');
	});

	it('closes an open p when a dt or dd starts', function () {
		const root = parse('<dl><dt>a<p>b<dd>c<p>d<dt>e</dl>');
		root.toString().should.eql('<dl><dt>a<p>b</p></dt><dd>c<p>d</p></dd><dt>e</dt></dl>');
		root.querySelector('dl').childNodes.map((n) => n.tagName).should.eql(['DT', 'DD', 'DT']);
	});

	it('handles upper case tag names', function () {
		const root = parse('<UL><LI><P>a<LI>b</UL><DL><DT><P>c<DD><P>d<DT>e</DL>');
		root.toString().should.eql('<UL><LI><P>a</P></LI><LI>b</LI></UL><DL><DT><P>c</P></DT><DD><P>d</P></DD><DT>e</DT></DL>');
	});

	it('handles mixed case tag names', function () {
		const root = parse('<ul><li><P>a<LI>b<li><p>c<LI>d</ul>');
		root.toString().should.eql('<ul><li><P>a</P></li><LI>b</LI><li><p>c</p></li><LI>d</LI></ul>');
	});
});
