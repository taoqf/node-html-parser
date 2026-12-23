const { parse } = require('@test/test-target');

describe('closest() with selectors that look at siblings or children', function () {
	const html = '<section><h2>Title</h2><ul><li>1</li><li><b>2</b><i></i></li><li>3</li></ul></section>';

	// closest() has to agree with matches() on the element and each of its ancestors
	function check(selector, expected) {
		const b = parse(html).querySelector('b');
		const ancestors = [b];
		while (ancestors[0].parentNode.rawTagName) ancestors.unshift(ancestors[0].parentNode);
		const match = ancestors.reverse().find((el) => el.matches(selector)) || null;
		const found = b.closest(selector);
		(match && match.rawTagName === expected || match === expected).should.eql(true);
		(found === match).should.eql(true, `${selector} found ${found && found.rawTagName}`);
	}

	it('counts the position among the siblings', function () {
		check('li:first-child', null);
		check('li:last-child', null);
		check('li:only-child', null);
		check('li:nth-child(2)', 'li');
		check('li:not(:first-child)', 'li');
	});

	it('sees the siblings before an element', function () {
		check('li + li', 'li');
		check('li ~ li', 'li');
		check('h2 + ul', 'ul');
		check('h2 + ul > li', 'li');
	});

	it('sees all children and descendants', function () {
		check('li:has(i)', 'li');
		check('section:has(> h2)', 'section');
		check('ul:not(:has(i))', null);
	});

	it('still matches the element itself and plain selectors', function () {
		check('b', 'b');
		check('b:first-child', 'b');
		check('section > ul', 'ul');
		check('*', 'b');
		check('.missing', null);
	});

	it('looks past a parsed root that was put in another tree', function () {
		const div = parse('<div></div>').firstChild;
		const inner = parse('<p><b></b></p>');
		div.appendChild(inner);
		const b = inner.querySelector('b');
		b.closest('div').should.equal(div);
		b.closest('div:has(p)').should.equal(div);
		(b.closest(':not(b, p, div)') === null).should.eql(true);
	});

	it('takes :scope as the element it is called on', function () {
		const root = parse(html);
		const b = root.querySelector('b');
		b.closest(':scope').should.equal(b);
		b.closest(':not(:scope)').should.equal(b.parentNode);
		b.closest('li:has(> i):not(:scope)').should.equal(b.parentNode);
		(b.closest(':scope > b') === null).should.eql(true);
		// Also at the top level, and below the top of a detached tree
		const top = parse('<b></b>').firstChild;
		top.closest(':scope').should.equal(top);
		(top.closest(':scope > b') === null).should.eql(true);
		const li = b.parentNode.remove();
		b.closest(':scope').should.equal(b);
		(b.closest(':scope > b') === null).should.eql(true);
		b.closest('li').should.equal(li);
	});

	it('refuses a selector that starts with a combinator, as browsers do', function () {
		const b = parse(html).querySelector('b');
		(() => b.closest('> li')).should.throw(/relative selector/i);
		b.closest('section:has(> h2)').rawTagName.should.eql('section');
	});

	it('works on a detached element', function () {
		const li = parse(html).querySelectorAll('li')[1].remove();
		li.closest('li').should.equal(li);
		(li.closest('ul') === null).should.eql(true);
		// It has no siblings, so it is the first, the last and the only child
		for (const selector of ['li:first-child', 'li:last-child', 'li:only-child', 'li:first-of-type', 'li:last-of-type', 'li:nth-child(1)']) {
			li.matches(selector).should.eql(true, selector);
			li.querySelector('b').closest(selector).should.equal(li);
		}
		for (const selector of ['li:nth-child(2)', 'li + li', 'li ~ li']) {
			li.matches(selector).should.eql(false, selector);
			(li.closest(selector) === null).should.eql(true, selector);
		}
	});
});
