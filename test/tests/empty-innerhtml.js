const { parse } = require('@test/test-target');

describe('setting empty content', function () {
	it('innerHTML = "" leaves no child nodes', function () {
		const div = parse('<div><span>x</span>text</div>').firstChild;
		div.innerHTML = '';
		div.childNodes.length.should.eql(0);
		(div.firstChild === undefined).should.eql(true);
		div.innerHTML.should.eql('');
	});
	it('set_content("") leaves no child nodes', function () {
		const div = parse('<div><span>x</span></div>').firstChild;
		div.set_content('');
		div.childNodes.length.should.eql(0);
	});
	it('innerHTML = "" on a raw text element leaves no child nodes', function () {
		const script = parse('<script>var a = 1;</script>').firstChild;
		script.innerHTML = '';
		script.childNodes.length.should.eql(0);
	});
});
