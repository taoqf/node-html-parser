const { parse, HTMLElement, TextNode, CommentNode } = require('@test/test-target');
const hp2 = require('htmlparser2')
const mochaEach = require('mocha-each');

// Use https://astexplorer.net/ to compare
const html = `
Leading text


<div>
  <p>Text Content</p>
  Goes Here
</div>
<input name="hello">
<!-- comment -->
<style>
  .abc {
    display: none
  }
</style>
<pre>
  block Text
</pre>
<span>The space between us</span>      <span>is vast</span>
Closing text
`;

function prepare() {
  const nodeMeta = [];
  const abbreviate = (s, maxLen = 8) =>
    (s.length > maxLen ? s.slice(0, maxLen) + '...' : s).replace(/(\r?\n)/g, '\\n');

  // Parse AST
  const hp2ast = hp2.parseDocument(html, { withEndIndices: true, withStartIndices: true });
  const ast = parse(html, { comment: true });

  // Prepare flatNodes
  ast.childNodes.forEach((n, idx, arr) => walk(arr, idx, hp2ast.childNodes));

  return { nodeMeta, ast, hp2ast };

  function walk(nodeArr, idx, mirrorArr) {
    const node = nodeArr[idx];
    const mirrorNode = mirrorArr[idx];

    const label = mirrorNode.type !== 'tag' ? `<${mirrorNode.type}: '${abbreviate(node.text)}'>` : node.tagName;
    nodeMeta.push([ label, node, mirrorNode ]);

    node.childNodes.forEach((n, idx, arr) => walk(arr, idx, mirrorNode.childNodes));
  }
}

// See: https://github.com/taoqf/node-html-parser/issues/137
describe(`Elements ranges`, function () {
  const { nodeMeta, ast } = prepare();

  before(() => {
    // Pre-check to make sure configured html is not altered
    ast.childNodes.length.should.be.greaterThan(2);
  });

  describe(`parsed elements created with proper ranges`, () => {
    mochaEach(nodeMeta).it(`%s`, (label, node, hp2Node) => {
      /* Ensure we have the right node mapping */
      const expectedProto = hp2Node.type === 'comment' ? CommentNode :
                            hp2Node.type === 'text' ? TextNode :
                            HTMLElement;
      Object.getPrototypeOf(node).constructor.should.eql(expectedProto);
      if (expectedProto === HTMLElement) node.tagName.toLocaleLowerCase().should.eql(hp2Node.name.toLocaleLowerCase());

      // Check range
      node.range.should.eql([ hp2Node.startIndex, hp2Node.endIndex + 1 ]);
    });
  });

  it(`new nodes are created with [ -1, -1 ] range by default`, () => {
    const nodes = [
      new HTMLElement('B', {}, '', null),
      new TextNode('text', null),
      new CommentNode('text', null)
    ];

    for (const node of nodes) node.range.should.eql([ -1, -1 ]);
  });

  describe(`elements without an end tag of their own`, () => {
    // The source text of every element, in document order
    const sources = (source, options) =>
      parse(source, options).querySelectorAll('*').map((el) => source.slice(...el.range));

    it(`end where the start tag that closes them begins`, () => {
      sources('<ul><li>a<li>b</li></ul>').should.eql([ '<ul><li>a<li>b</li></ul>', '<li>a', '<li>b</li>' ]);
      sources('<p>a<div>b</div>').should.eql([ '<p>a', '<div>b</div>' ]);
      sources('<table><tr><td>a<tr><td>b</td></tr></table>').should.eql([
        '<table><tr><td>a<tr><td>b</td></tr></table>', '<tr><td>a', '<td>a', '<tr><td>b</td></tr>', '<td>b</td>'
      ]);
    });

    it(`end where the end tag that closes them begins`, () => {
      sources('<ul><li>a</ul>b').should.eql([ '<ul><li>a</ul>', '<li>a' ]);
      sources('<section><p>a</section>b').should.eql([ '<section><p>a</section>', '<p>a' ]);
      sources('<select><option>a</select>b').should.eql([ '<select><option>a</select>', '<option>a' ]);
    });

    it(`end at the end of the input`, () => {
      sources('<div><p>a').should.eql([ '<div><p>a' ]);
      sources('<div><p>a', { parseNoneClosedTags: true }).should.eql([ '<div><p>a', '<p>a' ]);
      sources('a<textarea>b').should.eql([ '<textarea>b' ]);
    });

    it(`end where the tag that closes them begins with fixNestedATags and closeAllByClosing`, () => {
      sources('<a><b>x<a>y</a>', { fixNestedATags: true }).should.eql([ '<a><b>x', '<b>x', '<a>y</a>' ]);
      sources('<div><b><i>x</div>y', { closeAllByClosing: true }).should.eql([ '<div><b><i>x</div>', '<b><i>x', '<i>x' ]);
    });
  });
});