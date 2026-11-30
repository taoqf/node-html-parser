const { parse } = require('@test/test-target');

// https://github.com/taoqf/node-html-parser/issues/334
describe('script and style text is not entity-decoded', function () {
	it('keeps entities in a JSON-LD script', function () {
		const json = '{"name":"Tom &amp; Jerry","d":"14&quot; laptop"}';
		const script = parse(`<script type="application/ld+json">${json}</script>`).querySelector('script');
		script.text.should.eql(json);
		script.textContent.should.eql(json);
		script.firstChild.text.should.eql(json);
		JSON.parse(script.text).name.should.eql('Tom &amp; Jerry');
	});
	it('keeps entities in a style', function () {
		const style = parse('<style>a::after{content:"&gt;"}</style>').querySelector('style');
		style.textContent.should.eql('a::after{content:"&gt;"}');
	});
	it('decodes the text around a script but not inside it', function () {
		const div = parse('<div>a &amp; b<script>x &amp;&amp; y</script></div>').firstChild;
		div.textContent.should.eql('a & bx &amp;&amp; y');
	});
	it('sets script text as is', function () {
		const script = parse('<script></script>').firstChild;
		script.textContent = 'if (a && b) {}';
		script.toString().should.eql('<script>if (a && b) {}</script>');
		script.textContent.should.eql('if (a && b) {}');
	});
});
