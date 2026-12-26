const { parse } = require('@test/test-target');

describe('duplicate nodes passed to insertion methods', function () {
	it('append() keeps only the last occurrence of a repeated node', function () {
		const div = parse('<div><a>1</a><b>2</b><c>3</c></div>').firstChild;
		const a = div.querySelector('a');
		const b = div.querySelector('b');
		div.append(b, a, b);
		div.innerHTML.should.eql('<c>3</c><a>1</a><b>2</b>');
		div.childNodes.length.should.eql(3);
	});

	it('append() deduplicates repeated text nodes', function () {
		const div = parse('<div><a>1</a></div>').firstChild;
		const t = parse('hi').firstChild;
		div.append(t, t);
		div.innerHTML.should.eql('<a>1</a>hi');
		div.childNodes.length.should.eql(2);
	});

	it('prepend() keeps only the last occurrence of a repeated node', function () {
		const div = parse('<div><a>1</a><b>2</b></div>').firstChild;
		const a = div.querySelector('a');
		const b = div.querySelector('b');
		div.prepend(b, a, b);
		div.innerHTML.should.eql('<a>1</a><b>2</b>');
		div.childNodes.length.should.eql(2);
	});

	it('before() and after() keep only the last occurrence of a repeated node', function () {
		const r1 = parse('<div><a>1</a><b>2</b></div>');
		const a1 = r1.querySelector('a');
		const b1 = r1.querySelector('b');
		a1.before(b1, b1);
		r1.innerHTML.should.eql('<div><b>2</b><a>1</a></div>');
		r1.firstChild.childNodes.length.should.eql(2);

		const r2 = parse('<div><a>1</a><b>2</b></div>');
		const a2 = r2.querySelector('a');
		const b2 = r2.querySelector('b');
		a2.after(b2, b2);
		r2.innerHTML.should.eql('<div><a>1</a><b>2</b></div>');
		r2.firstChild.childNodes.length.should.eql(2);
	});

	it('replaceWith() keeps only the last occurrence of a repeated node', function () {
		const r = parse('<div><a>1</a><b>2</b></div>');
		const a = r.querySelector('a');
		const span = parse('<span>x</span>').firstChild;
		a.replaceWith(span, a, span);
		r.innerHTML.should.eql('<div><a>1</a><span>x</span><b>2</b></div>');
		r.firstChild.childNodes.length.should.eql(3);
	});

	it('set_content() keeps only the last occurrence of a repeated node', function () {
		const div = parse('<div><a>1</a><b>2</b></div>').firstChild;
		const a = div.querySelector('a');
		const b = div.querySelector('b');
		div.set_content([b, a, b]);
		div.innerHTML.should.eql('<a>1</a><b>2</b>');
		div.childNodes.length.should.eql(2);
	});
});
