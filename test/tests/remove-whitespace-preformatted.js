const { parse } = require('@test/test-target');

describe('removeWhitespace() and preformatted content', function () {
	it('keeps the content of pre and textarea as it is', function () {
		const html = '<pre>\n  indented\n    more\n</pre><textarea>  typed  </textarea>';
		const root = parse(`<div>\n  ${html}\n</div>`);
		root.removeWhitespace().toString().should.eql(`<div>${html}</div>`);
	});

	it('keeps it when the tags are written in upper case', function () {
		const root = parse('<PRE>\n  a\n</PRE>');
		root.removeWhitespace().toString().should.eql('<PRE>\n  a\n</PRE>');
	});

	it('keeps elements inside pre as they are when pre is parsed as markup', function () {
		const html = '<pre><b>a</b> <i> b </i>\n</pre>';
		const root = parse(html, { blockTextElements: { script: true } });
		root.removeWhitespace().toString().should.eql(html);
	});

	it('still cleans up the attributes of pre itself', function () {
		const root = parse('<pre   class="a"   id="b">  x  </pre>');
		root.removeWhitespace().toString().should.eql('<pre class="a" id="b">  x  </pre>');
	});
});
