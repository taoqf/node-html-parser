const { parse } = require('@test/test-target');

// Like in browsers, a comment holds raw text: entities in it are never decoded or encoded.
describe('CommentNode#textContent', function () {
	const getComment = (root) => root.firstChild.firstChild;

	for (const text of ['note', 'x < y', 'a & b', 'a &amp; b', 'é', '[if lt IE 9]><i></i><![endif]', '', '-', '--!']) {
		const html = `<p><!--${text}--></p>`;

		it(`reads ${JSON.stringify(text)} unchanged`, function () {
			getComment(parse(html, { comment: true })).textContent.should.eql(text);
		});

		it(`writes ${JSON.stringify(text)} unchanged`, function () {
			const root = parse('<p><!--old--></p>', { comment: true });
			getComment(root).textContent = text;
			root.toString().should.eql(html);
			getComment(parse(html, { comment: true })).textContent.should.eql(text);
		});
	}

	for (const text of ['--><b>x</b>', '--!><b>x</b>', '><b>x</b>', '-><b>x</b>']) {
		it(`does not let ${JSON.stringify(text)} end the comment`, function () {
			const root = parse('<p><!--old--></p>', { comment: true });
			getComment(root).textContent = text;
			const reparsed = parse(root.toString(), { comment: true });
			reparsed.querySelectorAll('b').length.should.eql(0);
			reparsed.firstChild.childNodes.length.should.eql(1);
		});
	}
});
