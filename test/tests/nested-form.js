const should = require('should');
const { parse } = require('@test/test-target');

describe('nested form', function () {
	it('ignores a form start tag while a form is already open', function () {
		const root = parse('<form id="outer"><form id="inner"><input name="a"></form><input name="b"></form>');
		root.querySelectorAll('form').length.should.eql(1);
		root.querySelector('form').id.should.eql('outer');
		root.querySelectorAll('input').length.should.eql(2);
		root.toString().should.eql('<form id="outer"><input name="a"></form><input name="b">');
	});
	it('allows a new form after the previous one closes', function () {
		const root = parse('<form id="a"></form><form id="b"><input></form>');
		root.querySelectorAll('form').map((form) => form.id).should.eql(['a', 'b']);
	});
	it('ignores a nested form in mixed case', function () {
		const root = parse('<FORM id="outer"><FoRm id="inner"><input></FORM>');
		root.querySelectorAll('form').length.should.eql(1);
		root.toString().should.eql('<FORM id="outer"><input></FORM>');
	});
});
