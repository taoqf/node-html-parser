const { parse } = require('@test/test-target');

describe('a button start tag inside an open button', function () {
	it('closes the open button and keeps both', function () {
		parse('<button id=1>a<button id=2>b').toString().should.eql('<button id=1>a</button><button id=2>b</button>');
		parse('<div><button>a<button>b</button></div>').toString().should.eql('<div><button>a</button><button>b</button></div>');
		parse('<BUTTON>a<BUTTON>b</BUTTON>').querySelectorAll('button').length.should.eql(2);
	});
});
