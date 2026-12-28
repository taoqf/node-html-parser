const { parse } = require('@test/test-target');

// https://github.com/taoqf/node-html-parser/issues/260
describe('Many unclosed tags', function () {
	it('keeps the content of dropped elements in document order', function () {
		parse('<div>1<b>2<i>3<u>4</u>5').outerHTML.should.eql('<div>123<u>4</u>5</div>');
		parse('<div>1<b>2<b>3<i>4').outerHTML.should.eql('<div>1<b>2</b>34</div>');
		parse('<div>1<template>2<b>3<i>4').outerHTML.should.eql('<div>1<template>234</template></div>');
		parse('<p>1<b>2<i>3').childNodes[0].childNodes.forEach((node) => node.parentNode.tagName.should.eql('P'));
	});

	it('stays linear in the number of unclosed tags', function () {
		const count = 20000;
		const row = '<span><font><i>x</i>';
		const start = Date.now();
		const root = parse('<div>' + row.repeat(count) + '</div>');
		(Date.now() - start).should.be.below(1000);
		root.querySelectorAll('i').length.should.eql(count);
		root.firstChild.childNodes.length.should.eql(count);
	});
});
