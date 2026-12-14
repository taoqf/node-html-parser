const { parse } = require('@test/test-target');

// https://github.com/taoqf/node-html-parser/issues/370
describe('setAttributes() and id', function () {
	it('clears the id when the new attributes have none', function () {
		const root = parse('<div id="a" class="c">x</div>');
		const div = root.firstChild;
		div.setAttributes({ title: 't' });
		div.toString().should.eql('<div title="t">x</div>');
		div.id.should.eql('');
		(root.getElementById('a') === null).should.eql(true);
		(root.querySelector('#a') === null).should.eql(true);
		root.structure.should.not.containEql('#a');
	});
	it('clears the id when there are no attributes left', function () {
		const div = parse('<div id="a"></div>').firstChild;
		div.setAttributes({});
		div.toString().should.eql('<div></div>');
		div.id.should.eql('');
	});
	it('still updates the id', function () {
		const root = parse('<div id="a"></div>');
		const div = root.firstChild;
		div.setAttributes({ id: 'b' });
		div.id.should.eql('b');
		root.getElementById('b').should.equal(div);
		(root.getElementById('a') === null).should.eql(true);
	});
	it('reads the id name in any letter case', function () {
		const root = parse('<div id="a"></div>');
		const div = root.firstChild;
		div.setAttributes({ ID: 'b' });
		div.id.should.eql('b');
		div.getAttribute('id').should.eql('b');
		root.getElementById('b').should.equal(div);
	});
});
