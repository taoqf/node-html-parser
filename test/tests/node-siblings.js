const assert = require('node:assert/strict');
const { parse } = require('@test/test-target');

describe('Node siblings', function () {
	const markup = '<p></p>text<!-- comment --><b></b>';

	it('walks forward and backward through elements, text and comments', function () {
		const root = parse(markup, { comment: true });
		const [first, text, comment, last] = root.childNodes;

		assert.equal(first.nextSibling, text);
		assert.equal(first.nextSibling.nextSibling, comment);
		assert.equal(comment.nextSibling, last);
		assert.equal(last.nextSibling, null);

		assert.equal(last.previousSibling, comment);
		assert.equal(last.previousSibling.previousSibling, text);
		assert.equal(text.previousSibling, first);
		assert.equal(first.previousSibling, null);
	});

	it('finds element siblings from text and comments', function () {
		const root = parse(markup, { comment: true });
		const [first, text, comment, last] = root.childNodes;

		for (const node of [text, comment]) {
			assert.equal(node.nextElementSibling, last);
			assert.equal(node.previousElementSibling, first);
		}

		assert.equal(last.nextElementSibling, null);
		assert.equal(first.previousElementSibling, null);
	});

	it('returns null when text and comments have no element siblings', function () {
		const root = parse('text<!-- comment -->', { comment: true });
		for (const node of root.childNodes) {
			assert.equal(node.previousElementSibling, null);
			assert.equal(node.nextElementSibling, null);
		}
	});

	it('returns null for detached nodes', function () {
		const root = parse(markup, { comment: true });
		for (const node of [root, ...root.childNodes]) {
			node.remove();

			assert.equal(node.nextSibling, null);
			assert.equal(node.previousSibling, null);
			assert.equal(node.nextElementSibling, null);
			assert.equal(node.previousElementSibling, null);
		}
	});
});
