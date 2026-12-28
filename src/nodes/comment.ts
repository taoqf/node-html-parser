import { encode } from 'entities';
import HTMLElement from './html';
import Node from './node';
import NodeType from './type';

export default class CommentNode extends Node {
	public clone(): CommentNode {
		return new CommentNode(this.rawText, null, undefined, this.rawTagName);
	}
	public constructor(public rawText: string, parentNode = null as HTMLElement | null, range?: [number, number], public rawTagName = '!--') {
		super(parentNode, range);
	}

	/**
	 * Node Type declaration.
	 * @type {Number}
	 */
	public nodeType = NodeType.COMMENT_NODE;

	/**
	 * Get unescaped text value of current node and its children.
	 * @return {string} text content
	 */
	public get text() {
		return this.rawText;
	}

	/**
	 * A comment holds raw text, so entities are neither decoded nor encoded.
	 */
	public get textContent() {
		return this.rawText;
	}

	public set textContent(val: string) {
		// text that would end the comment early can't be written raw, so it stays escaped
		this.rawText = /^-?>|--!?>/.test(val) ? encode(val) : val;
	}

	public toString() {
		return `<!--${this.rawText}-->`;
	}
}
