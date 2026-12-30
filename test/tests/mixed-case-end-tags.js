const { parse } = require('@test/test-target');

// Tag names are not case-sensitive, so `<Td>` has to behave like `<td>` and `<TD>`.
describe('end tags left out, tag names in mixed case', function () {
	const title = (html) => html.replace(/<(\/?)([a-z])/g, (_, slash, letter) => `<${slash}${letter.toUpperCase()}`);
	const upper = (html) => html.replace(/<(\/?)([a-z]+)/g, (_, slash, name) => `<${slash}${name.toUpperCase()}`);

	[
		['list items', '<ul><li>a<li>b</ul>c', '<ul><li>a</li><li>b</li></ul>c'],
		['terms and descriptions', '<dl><dt>a<dd>b</dl>c', '<dl><dt>a</dt><dd>b</dd></dl>c'],
		['rows and cells', '<table><tr><th>a<td>b<tr><td>c</table>d', '<table><tr><th>a</th><td>b</td></tr><tr><td>c</td></tr></table>d'],
		['sections', '<table><thead><tr><td>a<tbody><tr><td>b</table>c', '<table><thead><tr><td>a</td></tr></thead><tbody><tr><td>b</td></tr></tbody></table>c'],
		['options', '<select><option>a<option>b</select>c', '<select><option>a</option><option>b</option></select>c'],
		['a div after a p', '<p>a<div>b</div>', '<p>a</p><div>b</div>'],
	].forEach(([name, html, expected]) => {
		it(`closes ${name}`, function () {
			parse(html).toString().should.eql(expected);
			parse(upper(html)).toString().should.eql(upper(expected));
			parse(title(html)).toString().should.eql(title(expected));
		});
	});

	it('closes an element that is written in another case than the tag that ends it', function () {
		parse('<ul><li>a<Li>b</Ul>c').toString().should.eql('<ul><li>a</li><Li>b</Li></ul>c');
		parse('<ul><Li>a<li>b</ul>c').toString().should.eql('<ul><Li>a</Li><li>b</li></ul>c');
	});

	it('keeps the names as they were written', function () {
		const root = parse('<Ul><Li>a<Li>b</Ul>');
		root.querySelectorAll('li').map((li) => li.rawTagName).should.eql(['Li', 'Li']);
	});

	it('puts blocks on lines of their own in structuredText', function () {
		parse('<Div>a</Div><Div>b</Div>').structuredText.should.eql('a\nb');
		parse('<P>a<Br>b</P>').structuredText.should.eql('a\nb');
	});
});
