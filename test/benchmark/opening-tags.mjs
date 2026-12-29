// Compares opening-tag parsing of the current build with the last release.
// Usage: node ./test/benchmark/opening-tags.mjs [path to another build to compare with]
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const require = createRequire(import.meta.url);
const current = require('../../dist/index.cjs').parse;
const other = require(process.argv[2] ? resolve(process.argv[2]) : '@test/last-release').parse;

const lower = '<div class="a"><p>one <b>two</b> <i>three</i></p><ul><li>x</li><li><b>y</b></li></ul></div>';
const mixed = '<Div class="a"><P>one <B>two</B> <I>three</I></P><Ul><Li>x</Li><Li><B>y</B></Li></Ul></Div>';
const documents = {
	'lowercase': lower.repeat(2000),
	'mixed case': mixed.repeat(2000),
	'div in open b in p': '<p><b>x<div>y</div>'.repeat(5000),
	'unclosed b and p in li': '<li><b>c<p>d<div>e</div>f<p>g</li>'.repeat(4000),
	'nested div and b': '<div><b>x'.repeat(1500) + '</b></div>'.repeat(1500),
	'nested unclosed b': '<b>x'.repeat(3000) + '</p>'.repeat(3000),
};

function time(parse, html) {
	const start = process.hrtime.bigint();
	parse(html);
	return Number(process.hrtime.bigint() - start) / 1e6;
}
const median = (list) => list.sort((a, b) => a - b)[list.length >> 1];

for (const [name, html] of Object.entries(documents)) {
	const times = [[], []];
	for (let i = 0; i < 60; i++) {
		// Alternate the order, so that neither build always runs on a warm cache
		for (const k of i % 2 ? [0, 1] : [1, 0]) {
			const ms = time(k ? other : current, html);
			if (i >= 10) times[k].push(ms);
		}
	}
	const [a, b] = times.map(median);
	console.log(`${name.padEnd(24)} current ${a.toFixed(2)} ms, other ${b.toFixed(2)} ms, ${((a / b - 1) * 100).toFixed(1)} %`);
}
