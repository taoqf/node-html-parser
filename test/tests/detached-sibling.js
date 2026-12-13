const assert = require('node:assert/strict');
const { parse } = require('@test/test-target');

describe('Detached sibling operations', function () {
	for (const method of ['before', 'after', 'replaceWith']) {
		it(`${method} is a no-op after detaching a node`, function () {
			const root = parse('<p>original</p><b>other</b>');
			const element = root.childNodes[0];
			const replacement = root.childNodes[1];
			element.remove();

			element[method](replacement);

			assert.equal(String(root), '<b>other</b>');
			assert.equal(replacement.parentNode, root);
			assert.equal(String(element), '<p>original</p>');
			assert.equal(element.parentNode, null);
		});
	}

	it('still inserts or replaces nodes when a parent exists', function () {
		const root = parse('<p>original</p>');
		const element = root.childNodes[0];
		element.before(parse('<b>before</b>').childNodes[0]);
		element.after(parse('<i>after</i>').childNodes[0]);
		assert.equal(element.replaceWith('<strong>replacement</strong>'), element);
		assert.equal(String(root), '<b>before</b><strong>replacement</strong><i>after</i>');
	});
});
