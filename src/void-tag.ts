// Every casing of the built-in void tags, so that a lookup does not have to normalize the tag
const builtInVoidTags = new Set(
	['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'].flatMap((tag) => {
		return [...tag].reduce((variants, c) => variants.flatMap((v) => [v + c, v + c.toUpperCase()]), ['']);
	})
);

export default class VoidTag {
	private customVoidTags?: Set<string>;
	constructor(
		public addClosingSlash = false,
		tags?: string[]
	) {
		if (Array.isArray(tags)) {
			this.customVoidTags = new Set(tags.map((tag) => tag.toLowerCase()));
		}
	}
	public formatNode(tag: string, attrs: string, innerHTML: string) {
		const addClosingSlash = this.addClosingSlash;
		const closingSpace = (addClosingSlash && attrs && !attrs.endsWith(' ')) ? ' ' : '';
		const closingSlash = addClosingSlash ? `${closingSpace}/` : '';
		return this.isVoidElement(tag) ? `<${tag}${attrs}${closingSlash}>` : `<${tag}${attrs}>${innerHTML}</${tag}>`;
	}
	public isVoidElement(tag: string) {
		return this.customVoidTags ? this.customVoidTags.has(tag.toLowerCase()) : builtInVoidTags.has(tag);
	}
}
