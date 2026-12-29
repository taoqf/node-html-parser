import { decodeHTML, encode } from 'entities';
import NodeType from './type';
import type HTMLElement from './html';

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
			const children = this.parentNode.childNodes;
			this.parentNode.childNodes = children.filter((child) => {
				return this !== child;
			});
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
		if (this.parentNode) {
			const children = this.parentNode.childNodes;
			let i = 0;
			while (i < children.length) {
				const child = children[i++];
				if (this === child) return children[i] || null;
			}
			return null;
		}
	}

	public get nextElementSibling(): HTMLElement | null {
		if (this.parentNode) {
			const children = this.parentNode.childNodes;
			let i = 0;
			let find = false;
			while (i < children.length) {
				const child = children[i++];
				if (find) {
					if (child?.nodeType === NodeType.ELEMENT_NODE) {
						return child as HTMLElement;
					}
				} else if (this === child) {
					find = true;
				}
			}
			return null;
		}
	}

	public get previousSibling(): Node | null {
		if (this.parentNode) {
			const children = this.parentNode.childNodes;
			let i = children.length;
			while (i > 0) {
				const child = children[--i];
				if (this === child) return children[i - 1] || null;
			}
			return null;
		}
	}

	public get previousElementSibling(): HTMLElement | null {
		if (this.parentNode) {
			const children = this.parentNode.childNodes;
			let i = children.length;
			let find = false;
			while (i > 0) {
				const child = children[--i];
				if (find) {
					if (child?.nodeType === NodeType.ELEMENT_NODE) {
						return child as HTMLElement;
					}
				} else if (this === child) {
					find = true;
				}
			}
			return null;
		}
	}
}
