const { parse } = require('@test/test-target');

describe('unclosed rt and rp tags', function () {
	it('keeps an rt whose end tag is omitted before </ruby>', function () {
		const root = parse('<ruby>君<rt>くん</ruby>');
		root.toString().should.eql('<ruby>君<rt>くん</rt></ruby>');
		root.querySelector('rt').parentNode.tagName.should.eql('RUBY');
	});

	it('keeps the ruby inside its paragraph', function () {
		const root = parse('<p><ruby>君<rt>くん</ruby>です</p>');
		root.toString().should.eql('<p><ruby>君<rt>くん</rt></ruby>です</p>');
		root.querySelector('ruby').parentNode.tagName.should.eql('P');
	});

	it('closes an open rt or rp when the next rt or rp starts', function () {
		const root = parse('<ruby>漢<rp>(<rt>kan<rp>)</ruby>');
		root.toString().should.eql('<ruby>漢<rp>(</rp><rt>kan</rt><rp>)</rp></ruby>');
		const ruby = root.querySelector('ruby');
		ruby.childNodes.filter((n) => n.tagName).map((n) => n.tagName).should.eql(['RP', 'RT', 'RP']);
		ruby.querySelectorAll('rp, rt').map((n) => n.text).should.eql(['(', 'kan', ')']);
	});

	it('keeps every rt when only some end tags are omitted', function () {
		const root = parse('<ruby>a<rt>b<rt>c</rt></ruby><ruby>君<rt>くん</rt>子<rt>し</ruby>');
		root.toString().should.eql('<ruby>a<rt>b</rt><rt>c</rt></ruby><ruby>君<rt>くん</rt>子<rt>し</rt></ruby>');
		root.querySelectorAll('rt').map((n) => n.text).should.eql(['b', 'c', 'くん', 'し']);
	});

	it('closes an open rp when another rp starts', function () {
		const root = parse('<ruby>漢<rt>kan<rp>(<rp>)</ruby>');
		root.toString().should.eql('<ruby>漢<rt>kan</rt><rp>(</rp><rp>)</rp></ruby>');
	});

	it('handles upper case tag names', function () {
		const root = parse('<RUBY>a<RT>b<RP>c</RUBY><RUBY>漢<RP>(<RT>kan<RP>)</RUBY>');
		root.toString().should.eql('<RUBY>a<RT>b</RT><RP>c</RP></RUBY><RUBY>漢<RP>(</RP><RT>kan</RT><RP>)</RP></RUBY>');
	});

	it('handles mixed case tag names', function () {
		const root = parse('<RUBY>a<rt>1<RT>2<RT>3<rt>4<RP>5<RP>6<rp>7<RT>8<rp>9<RP>10<rt>11<RT>12</RUBY>');
		root.toString().should.eql('<RUBY>a<rt>1</rt><RT>2</RT><RT>3</RT><rt>4</rt><RP>5</RP><RP>6</RP><rp>7</rp><RT>8</RT><rp>9</rp><RP>10</RP><rt>11</rt><RT>12</RT></RUBY>');
	});
});
