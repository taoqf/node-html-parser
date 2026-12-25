const { parse } = require('@test/test-target');

// https://github.com/taoqf/node-html-parser/issues/62
describe('quote attributes', function () {
  it('escapes double quotes when using setAttribute', function () {
    const root = parse(`<div></div>`);
    const div = root.firstChild;
    div.setAttribute('foo', '[{"bar":"baz"}]');
    div
      .toString()
      .should.eql('<div foo="[{&quot;bar&quot;:&quot;baz&quot;}]"></div>');
  });

  it('escapes double quotes when using setAttributes', function () {
    const root = parse(`<div></div>`);
    const div = root.firstChild;
    div.setAttributes({ foo: '[{"bar":"baz"}]' });
    div
      .toString()
      .should.eql('<div foo="[{&quot;bar&quot;:&quot;baz&quot;}]"></div>');
  });

  it('parses attributes containing &quot;', function () {
    const root = parse('<div foo="[{&quot;bar&quot;:&quot;baz&quot;}]"></div>');
    const div = root.firstChild;
    div.getAttribute('foo').should.eql('[{"bar":"baz"}]');
    div.attributes.should.eql({
      foo: '[{"bar":"baz"}]',
    });
  });

  it('preserves consecutive backslashes through a setAttribute round-trip', function () {
    const root = parse('<div></div>');
    const div = root.firstChild;
    const value = 'C:\\\\Users\\\\me'; // C:\\Users\\me (doubled backslashes)
    div.setAttribute('path', value);
    parse(div.toString()).firstChild.getAttribute('path').should.equal(value);
  });

  it('quotes literal "null" and "" values in setAttributes', function () {
    const root = parse('<div></div>');
    const div = root.firstChild;
    div.setAttributes({ a: 'null', b: '""' });
    div.toString().should.eql('<div a="null" b="&quot;&quot;"></div>');
    div.getAttribute('a').should.equal('null');
    div.getAttribute('b').should.equal('""');
    const reparsed = parse(div.toString()).firstChild;
    reparsed.getAttribute('a').should.equal('null');
    reparsed.getAttribute('b').should.equal('""');
  });

  it('serializes empty string and null values as valueless attributes in setAttributes', function () {
    const root = parse('<div></div>');
    const div = root.firstChild;
    div.setAttributes({ disabled: '', hidden: null, count: 0, n: 12 });
    div.toString().should.eql('<div disabled hidden count="0" n="12"></div>');
    div.getAttribute('disabled').should.equal('');
    div.getAttribute('hidden').should.equal('');
    div.getAttribute('count').should.equal('0');
    div.getAttribute('n').should.equal('12');
  });
});
