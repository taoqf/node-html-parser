const { parse } = require('@test/test-target');

// https://github.com/taoqf/node-html-parser/issues/340
describe('attribute names that match Object.prototype members', function () {
	it('getAttribute does not throw for toString', function () {
		const div = parse('<div toString>x</div>').querySelector('div');
		should.not.exist(div.getAttribute('id'));
		div.getAttribute('tostring').should.eql('');
	});
	it('getAttribute does not throw for constructor', function () {
		const div = parse('<div constructor="a">x</div>').querySelector('div');
		should.not.exist(div.getAttribute('id'));
		div.getAttribute('constructor').should.eql('a');
	});
	it('hasAttribute ignores inherited members', function () {
		const p = parse('<p>x</p>').querySelector('p');
		p.hasAttribute('constructor').should.eql(false);
		p.hasAttribute('toString').should.eql(false);
		should.not.exist(p.getAttribute('valueOf'));
	});
	it('attribute selectors work on such a page', function () {
		const root = parse('<div toString><a href="/x">x</a></div>');
		root.querySelector('a[href]').getAttribute('href').should.eql('/x');
		should.not.exist(root.querySelector('[constructor]'));
	});
	it('attributes and rawAttributes have only own keys', function () {
		const div = parse('<div valueOf="v">x</div>').querySelector('div');
		Object.keys(div.attributes).should.eql(['valueOf']);
		div.attributes.valueOf.should.eql('v');
		Object.keys(div.rawAttributes).should.eql(['valueOf']);
	});
});
