const assert = require('node:assert/strict');
const { parse } = require('@test/test-target');

describe('Nodes removed while trimming', function () {
	it('keeps a detached element from changing its former parent after trimRight()', function () {
		const div = parse('<div><b>keep</b>text!<span>removed</span>tail</div>').firstChild;
		const [, text, span, tail] = div.childNodes;

		div.trimRight(/!/);
		span.replaceWith('<i>new</i>');

		assert.equal(div.toString(), '<div><b>keep</b>text</div>');
		assert.equal(text.parentNode, div);
		assert.equal(span.parentNode, null);
		assert.equal(span.firstChild.parentNode, span);
		assert.equal(tail.parentNode, null);
	});

	it('detaches only the text nodes discarded by removeWhitespace()', function () {
		const div = parse('<div> <b>keep</b>\n</div>').firstChild;
		const [before, bold, after] = div.childNodes;

		div.removeWhitespace();

		assert.equal(before.parentNode, null);
		assert.equal(after.parentNode, null);
		assert.equal(bold.parentNode, div);
		assert.equal(div.firstChild, bold);
	});
});
