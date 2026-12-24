const { parse } = require('@test/test-target');

describe('setting textContent', function () {
	it('takes the old children out of the element', function () {
		const div = parse('<div><p>old</p></div>').firstChild;
		const p = div.firstChild;
		div.textContent = 'new';
		div.toString().should.eql('<div>new</div>');
		(p.parentNode === null).should.be.true();
		(p.closest('div') === null).should.be.true();
		div.firstChild.parentNode.should.equal(div);
	});
	it('still writes a number', function () {
		const div = parse('<div>old</div>').firstChild;
		div.textContent = 0;
		div.toString().should.eql('<div>0</div>');
	});
	it('leaves the element empty for null and an empty string', function () {
		for (const value of [null, '']) {
			const div = parse('<div><p>old</p></div>').firstChild;
			div.textContent = value;
			div.toString().should.eql('<div></div>');
			div.childNodes.length.should.equal(0);
		}
	});
});
