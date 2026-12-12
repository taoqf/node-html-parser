const { parse } = require('@test/test-target');

// Like in browsers, script and style hold raw text: content set on them is never read as markup.
describe('setting the content of script and style', function () {
	const code = 'for (let i = 0; i<n && n>1; i++) { s += "</div><p>&amp;"; } <!-- note -->';

	for (const tag of ['script', 'style', 'SCRIPT']) {
		it(`innerHTML keeps the text of <${tag}> unchanged`, function () {
			const el = parse(`<${tag}></${tag}>`).firstChild;
			el.innerHTML = code;
			el.innerHTML.should.eql(code);
			el.text.should.eql(code);
			el.childNodes.length.should.eql(1);
			el.firstChild.parentNode.should.equal(el);
		});

		it(`set_content() keeps the text of <${tag}> unchanged`, function () {
			const el = parse(`<${tag}></${tag}>`).firstChild;
			el.set_content(code).should.equal(el);
			el.toString().should.eql(`<${tag}>${code}</${tag}>`);
			el.firstChild.parentNode.should.equal(el);
		});
	}

	it('innerHTML can be written back without changing the document', function () {
		const html = `<body><script type="module">${code}</script></body>`;
		const root = parse(html);
		const script = root.querySelector('script');
		script.innerHTML = script.innerHTML; // eslint-disable-line no-self-assign
		root.toString().should.eql(html);
	});

	it('insertAdjacentHTML() adds raw text inside, and markup next to the element', function () {
		const root = parse('<div><script>1;</script></div>');
		const script = root.querySelector('script');
		script.insertAdjacentHTML('beforeend', code);
		script.insertAdjacentHTML('afterbegin', 'a<b && c>d;');
		script.insertAdjacentHTML('afterend', '<p>x</p>');
		script.innerHTML.should.eql(`a<b && c>d;1;${code}`);
		root.querySelector('div > p').text.should.eql('x');
	});

	it('still reads markup when blockTextElements leaves the element out', function () {
		const script = parse('<script></script>', { blockTextElements: { style: true } }).firstChild;
		script.innerHTML = '<p>x</p>';
		script.querySelector('p').text.should.eql('x');
		script.set_content('<b>y</b>');
		script.querySelector('b').text.should.eql('y');
	});

	it('still reads markup in other elements', function () {
		const pre = parse('<pre></pre>').firstChild;
		pre.innerHTML = '<b>x</b>';
		pre.querySelector('b').text.should.eql('x');
	});

	it('set_content() still accepts nodes', function () {
		const script = parse('<script></script>').firstChild;
		script.set_content(parse('<script>a<b</script>').firstChild.childNodes);
		script.toString().should.eql('<script>a<b</script>');
	});
});
