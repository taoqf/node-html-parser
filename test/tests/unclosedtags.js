const { parse, valid } = require('@test/test-target');

describe('Unclosed tags', function () {
	it('Unclosed tags should be closed at end of parent element', function () {
    const html = '<p>not bold<b>bold</p><p>more</p>';
    valid(html, { closeAllByClosing: true }).should.be.true();
    const root = parse(html, { closeAllByClosing: true });
    root.outerHTML.should.equal('<p>not bold<b>bold</b></p><p>more</p>');
	});
	it('Nested unclosed tags should be closed at end of parent element', function () {
    const html = '<p>not bold<b>bold<i>bold italic</p><p>more</p>';
    valid(html, { closeAllByClosing: true }).should.be.true();
    const root = parse(html, { closeAllByClosing: true });
    root.outerHTML.should.equal('<p>not bold<b>bold<i>bold italic</i></b></p><p>more</p>');
  });
	it('Closing tag should only close the innermost matching ancestor', function () {
    const html = '<div><div><span>a</div><p>b</p></div>';
    valid(html, { closeAllByClosing: true }).should.be.true();
    const root = parse(html, { closeAllByClosing: true });
    root.outerHTML.should.equal('<div><div><span>a</span></div><p>b</p></div>');
	});
	it('Closing tag should not close an outer matching ancestor separated by another element', function () {
    const html = '<section><div><section><i>x</section>y</div>z</section>';
    valid(html, { closeAllByClosing: true }).should.be.true();
    const root = parse(html, { closeAllByClosing: true });
    root.outerHTML.should.equal('<section><div><section><i>x</i></section>y</div>z</section>');
	});
});
