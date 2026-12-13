const { parse } = require('@test/test-target');

// Tag names that are also properties of Object.prototype (or of the Object function)
const names = ['constructor', 'toString', 'valueOf', 'hasOwnProperty', 'isPrototypeOf', 'propertyIsEnumerable', 'toLocaleString'];

describe('tag names that are Object.prototype properties', function () {
	it('does not close an open p, li, dt, td or option when such a tag starts', function () {
		for (const name of names) {
			parse(`<p>a<${name}>b</${name}>c</p>`).toString().should.eql(`<p>a<${name}>b</${name}>c</p>`);
			parse(`<ul><li>a<${name}>b</${name}></li></ul>`).toString().should.eql(`<ul><li>a<${name}>b</${name}></li></ul>`);
			parse(`<dl><dt>a<${name}>b</${name}></dt></dl>`).toString().should.eql(`<dl><dt>a<${name}>b</${name}></dt></dl>`);
			parse(`<table><tr><td>a<${name}>b</${name}></td></tr></table>`)
				.toString()
				.should.eql(`<table><tr><td>a<${name}>b</${name}></td></tr></table>`);
			parse(`<select><option>a<${name}>b</${name}></option></select>`)
				.toString()
				.should.eql(`<select><option>a<${name}>b</${name}></option></select>`);
		}
		const root = parse('<p>a<toString>b</toString>c</p>');
		root.childNodes.length.should.eql(1);
		root.querySelector('p').text.should.eql('abc');
	});

	it('keeps a child inside such an element', function () {
		for (const child of ['name', 'length', 'prototype', 'keys']) {
			parse(`<constructor><${child}>a</${child}></constructor>`).toString().should.eql(`<constructor><${child}>a</${child}></constructor>`);
		}
		parse('<toString><name>a</name></toString>').toString().should.eql('<toString><name>a</name></toString>');
		parse('<constructor><constructor>a</constructor></constructor>').toString().should.eql('<constructor><constructor>a</constructor></constructor>');
	});

	it('does not close an open li at such an end tag', function () {
		for (const name of names) {
			const root = parse(`<ul><li>a</${name}>b</li></ul>`);
			root.toString().should.eql('<ul><li>ab</li></ul>');
			root.querySelector('li').text.should.eql('ab');
		}
	});

	it('does not throw on a caller or arguments tag next to such a tag', function () {
		for (const name of names) {
			for (const child of ['caller', 'arguments']) {
				parse(`<${name}><${child}>a</${child}></${name}>`).toString().should.eql(`<${name}><${child}>a</${child}></${name}>`);
				parse(`<${child}><${name}>a</${child}>b`).toString().should.eql(`<${child}>ab</${child}>`);
				parse(`<${child}><${name}>a</${child}>b`, { preserveTagNesting: true }).toString().should.eql(`<${child}>ab</${child}>`);
			}
		}
		parse('<CALLER><Constructor>a</CALLER>b', { lowerCaseTagName: true }).toString().should.eql('<caller>ab</caller>');
	});

	it('works with the lowerCaseTagName option', function () {
		parse('<P>a<Constructor>b</Constructor>c</P>', { lowerCaseTagName: true }).toString().should.eql('<p>a<constructor>b</constructor>c</p>');
		parse('<UL><LI>a</CONSTRUCTOR>b</LI></UL>', { lowerCaseTagName: true }).toString().should.eql('<ul><li>ab</li></ul>');
	});

	it('parses them like any other unknown tag name', function () {
		const templates = [
			(t) => `<div><${t}>a</div>b`,
			(t) => `<div><${t}><name>a</div>b`,
			(t) => `<${t}><p>a</${t}>b`,
			(t) => `<${t}><li>a</${t}>b`,
			(t) => `<${t}><b>a</${t}>b`,
			(t) => `<p>a<${t}>b<div>c</div></p>`,
		];
		const optionSets = [{}, { lowerCaseTagName: true }, { parseNoneClosedTags: true }, { closeAllByClosing: true }];
		for (const name of names) {
			// Same length, so the ranges compare too
			const other = name.slice(0, -1) + 'q';
			for (const template of templates) {
				for (const options of optionSets) {
					const expected = parse(template(other), options);
					const actual = parse(template(name), options);
					const [nameAsParsed, otherAsParsed] = options.lowerCaseTagName ? [name.toLowerCase(), other.toLowerCase()] : [name, other];
					actual.toString().should.eql(expected.toString().split(otherAsParsed).join(nameAsParsed));
					actual.querySelectorAll('*').map((n) => n.range).should.eql(expected.querySelectorAll('*').map((n) => n.range));
				}
			}
		}
	});
});
