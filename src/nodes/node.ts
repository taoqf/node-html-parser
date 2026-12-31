import { decodeHTML, encode } from 'entities';
import NodeType from './type';
import type HTMLElement from './html';

/**
 * Copy of children without node. Always a new array, so that nodes can be removed while iterating over the old one.
 * @internal
 */
export function withoutChild(children: Node[], node: Node): Node[] {
	const index = children.indexOf(node);
	if (index === -1 || children.includes(node, index + 1)) return children.filter((child) => child !== node);
	const rest = children.slice();
	rest.splice(index, 1);
	return rest;
}

// Index of the last sibling returned from each childNodes array. Only a hint: the array may have changed since.
const lastIndexes = new WeakMap<Node[], number>();

/**
 * Index of node in children. Starts at the last result, so that walking over all siblings is linear.
 */
function indexOfChild(children: Node[], node: Node): number {
	const last = lastIndexes.get(children) ?? 0;
	const index = children.indexOf(node, Math.max(last - 1, 0));
	return index === -1 ? children.indexOf(node) : index;
}

/**
 * Node Class as base class for TextNode and HTMLElement.
 */
export default abstract class Node {
	abstract rawTagName: string;
	abstract nodeType: NodeType;
	public childNodes = [] as Node[];
	public range: readonly [number, number];
	abstract text: string;
	abstract rawText: string;
	// abstract get rawText(): string;
	abstract toString(): string;
	abstract clone(): Node;
	public constructor(
		public parentNode = null as HTMLElement | null,
		range?: [number, number]
	) {
		Object.defineProperty(this, 'range', {
			enumerable: false,
			writable: true,
			configurable: true,
			value: range ?? [-1, -1]
		});
	}
	/**
	 * Remove current node
	 */
	public remove() {
		if (this.parentNode) {
			this.parentNode.childNodes = withoutChild(this.parentNode.childNodes, this);
			this.parentNode = null;
		}
		return this;
	}
	public get innerText() {
		return this.rawText;
	}
	public get textContent() {
		return decodeHTML(this.rawText);
	}
	public set textContent(val: string) {
		this.rawText = encode(val);
	}

	public get nextSibling(): Node | null {
		return this.sibling(1);
	}

	public get nextElementSibling(): HTMLElement | null {
		return this.sibling(1, true) as HTMLElement | null;
	}

	public get previousSibling(): Node | null {
		return this.sibling(-1);
	}

	public get previousElementSibling(): HTMLElement | null {
		return this.sibling(-1, true) as HTMLElement | null;
	}

	/**
	 * Closest sibling after (step 1) or before (step -1) this node
	 */
	private sibling(step: 1 | -1, elementsOnly = false): Node | null {
		if (!this.parentNode) return null;
		const children = this.parentNode.childNodes;
		let i = indexOfChild(children, this);
		if (i === -1) return null;
		i += step;
		if (elementsOnly) {
			while (i >= 0 && i < children.length && children[i]?.nodeType !== NodeType.ELEMENT_NODE) i += step;
		}
		lastIndexes.set(children, i);
		return children[i] || null;
	}
}
