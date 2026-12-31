const { parse } = require('@test/test-target');

describe('raw-text and RCDATA elements', function () {
	it('keeps <textarea> content as inert text when unclosed at end of input', function () {
		const root = parse('<div><textarea><script>alert(1)</script>');
		root.toString().should.eql('<div><textarea><script>alert(1)</script></textarea></div>');
	});
	it('keeps <title> content as inert text when unclosed at end of input', function () {
		const root = parse('<div><title><script>alert(1)</script>');
		should.not.exist(root.querySelector('div script'));
	});
	it('keeps <iframe>, <xmp>, <noembed> and <noframes> content as text', function () {
		for (const tag of ['iframe', 'xmp', 'noembed', 'noframes']) {
			const root = parse(`<div><${tag}><script>alert(1)</script>`);
			should.not.exist(root.querySelector('div script'));
		}
	});
	it('parses <textarea> content as text even when it looks like markup', function () {
		const root = parse('<textarea>user typed <b>hi</b></textarea>');
		should.not.exist(root.querySelector('textarea b'));
		root.querySelector('textarea').text.should.eql('user typed <b>hi</b>');
	});
	it('preserves whitespace-only RCDATA content', function () {
		const content = ' \n\t ';
		for (const tag of ['textarea', 'title']) {
			const root = parse(`<${tag}>${content}</${tag}>`);
			root.querySelector(tag).text.should.eql(content);
		}
	});
	it('does not interpret regex metacharacters in a custom block-text tag name', function () {
		const root = parse('<x.foo>before</xZfoo>tail</x.foo>', {
			blockTextElements: { 'x.foo': true },
		});
		root.firstChild.text.should.eql('before</xZfoo>tail');
	});
	it('matches end tags followed by whitespace before ">"', function () {
		const root = parse('<div><title>test</title\n><p>test</p></div>');
		root.querySelector('title').text.should.eql('test');
		root.querySelector('p').text.should.eql('test');
	});
	it('matches end tags case-insensitively', function () {
		const root = parse('<div><textarea>a&lt;b</TEXTAREA><p>x</p></div>');
		should.exist(root.querySelector('p'));
	});
	it('treats everything after <plaintext> as raw text', function () {
		const root = parse('<div><plaintext><script>alert(1)</script>');
		should.not.exist(root.querySelector('div script'));
		root.querySelector('plaintext').rawText.should.containEql('<script>');
	});
	it('does not drop a nested unclosed raw-text element at end of input', function () {
		const root = parse('<div><span><textarea><script>alert(1)</script>');
		should.exist(root.querySelector('textarea'));
	});

	it('does not drop a nested unclosed <template> at end of input', function () {
		const root = parse('<div><template><script>alert(1)</script>');
		should.exist(root.querySelector('template'));
		// template contents are inert in browsers; they must stay inside the template
		const tpl = root.querySelector('template');
		should.exist(tpl.querySelector('script'));
	});
	it('does not drop nested unclosed <math> or <svg> at end of input', function () {
		for (const tag of ['math', 'svg']) {
			const root = parse(`<div><${tag}><script>alert(1)</script>`);
			should.exist(root.querySelector(tag));
		}
	});
	it('treats a self-closed raw-text element as empty and keeps parsing the markup after it', function () {
		const root = parse('<body>\n<title/>\n<div class="C "><span class="N">text</span></div>\n</body>');
		root.querySelector('title').childNodes.length.should.eql(0);
		root.querySelectorAll('.C > .N').map((el) => el.rawText).should.eql(['text']);
		for (const tag of ['textarea', 'iframe', 'xmp', 'noembed', 'noframes', 'script', 'style']) {
			const el = parse(`<div><${tag}/><p>x</p></div>`);
			el.querySelector(tag).childNodes.length.should.eql(0);
			el.querySelector('div > p').text.should.eql('x');
		}
	});
});
