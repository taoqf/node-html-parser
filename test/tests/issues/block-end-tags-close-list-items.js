const { parse } = require('@test/test-target');

// End tags that generate implied end tags in the HTML spec ("in body"). pre is a block text
// element by default, so it is tested with blockTextElements: {}.
const tags = ['address', 'article', 'aside', 'blockquote', 'button', 'center', 'details', 'dialog', 'dir', 'div', 'dl',
	'fieldset', 'figcaption', 'figure', 'footer', 'header', 'hgroup', 'listing', 'main', 'menu', 'nav', 'ol', 'pre',
	'search', 'section', 'select', 'summary', 'ul'];
const options = { blockTextElements: {} };

describe('unclosed li, dt, dd and p tags before a block end tag', function () {
	it('keeps every li when a menu or dir ends', function () {
		const root = parse('<menu><li>a<li>b</menu><dir><li>c</dir><p>d');
		root.toString().should.eql('<menu><li>a</li><li>b</li></menu><dir><li>c</li></dir><p>d</p>');
		root.querySelectorAll('menu > li').map((n) => n.text).should.eql(['a', 'b']);
		root.querySelectorAll('dir > li').map((n) => n.text).should.eql(['c']);
		root.querySelector('p').parentNode.should.equal(root);
	});

	it('keeps dt and dd groups wrapped in a div', function () {
		const root = parse('<dl><div><dt>a<dd>b</div><div><dt>c<dd>d</div></dl>e');
		root.toString().should.eql('<dl><div><dt>a</dt><dd>b</dd></div><div><dt>c</dt><dd>d</dd></div></dl>e');
		root.querySelectorAll('dl > div > dd').map((n) => n.text).should.eql(['b', 'd']);
	});

	it('closes an open li, dt or dd at each of these end tags', function () {
		for (const tag of tags) {
			for (const item of ['li', 'dt', 'dd']) {
				parse(`<${tag}><${item}>a</${tag}>b`, options).toString().should.eql(`<${tag}><${item}>a</${item}></${tag}>b`);
			}
		}
	});

	it('closes an open p inside an li at each of these end tags', function () {
		for (const tag of tags) {
			parse(`<${tag}><li>a<p>b</${tag}>c`, options).toString().should.eql(`<${tag}><li>a<p>b</p></li></${tag}>c`);
		}
		const root = parse('<ol><li>a<p>b</ol>c');
		root.querySelector('ol > li > p').text.should.eql('b');
		root.lastChild.text.should.eql('c');
	});

	it('only closes an open li, dt, dd or p right above the block that ends', function () {
		const root = parse('<menu><li>a</div>b</section></menu><dl><dt>c</dir>d</dl>');
		root.toString().should.eql('<menu><li>ab</li></menu><dl><dt>cd</dt></dl>');
		root.querySelector('li').text.should.eql('ab');
		parse('<ul><li>a<p>b</nav>c</ul>').toString().should.eql('<ul><li>a<p>bc</p></li></ul>');
		parse('<div><object>a</div>b</object>').toString().should.eql('<div><object>ab</object></div>');
		parse('<div><object><li>a</div>b</li></object></div>').toString().should.eql('<div><object><li>ab</li></object></div>');
		parse('<section><template><li>a</section>b</li></template></section>').toString().should.eql('<section><template><li>ab</li></template></section>');
		parse('<span><li>a</span>b</li>').toString().should.eql('<span><li>ab</li></span>');
	});

	it('handles upper case tag names', function () {
		for (const tag of tags.map((t) => t.toUpperCase())) {
			parse(`<${tag}><LI>a<P>b</${tag}><${tag}><DT>c</${tag}><${tag}><DD>d</${tag}>`, options)
				.toString()
				.should.eql(`<${tag}><LI>a<P>b</P></LI></${tag}><${tag}><DT>c</DT></${tag}><${tag}><DD>d</DD></${tag}>`);
		}
	});

	it('matches the end tag name case-sensitively', function () {
		parse('<DIV><LI>a</div>b').toString().should.eql('<DIV>ab</DIV>');
	});

	it('works with the lowerCaseTagName option', function () {
		parse('<DIR><LI>a<P>b</DIR><MENU><DT>c</MENU>', { lowerCaseTagName: true })
			.toString()
			.should.eql('<dir><li>a<p>b</p></li></dir><menu><dt>c</dt></menu>');
	});
});
