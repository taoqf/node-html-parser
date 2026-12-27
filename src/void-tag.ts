export default class VoidTag {
	private voidTags: Set<string>;
	public constructor(
		public addClosingSlash = false,
		tags?: string[]
	) {
		const names = Array.isArray(tags) ? tags : ['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'];
		this.voidTags = new Set(names.map((tag) => tag.toLowerCase()));
	}
	public formatNode(tag: string, attrs: string, innerHTML: string) {
		const addClosingSlash = this.addClosingSlash;
		const closingSpace = (addClosingSlash && attrs && !attrs.endsWith(' ')) ? ' ' : '';
		const closingSlash = addClosingSlash ? `${closingSpace}/` : '';
		return this.isVoidElement(tag) ? `<${tag}${attrs}${closingSlash}>` : `<${tag}${attrs}>${innerHTML}</${tag}>`;
	}
	public isVoidElement(tag: string) {
		return this.voidTags.has(tag.toLowerCase());
	}
}
