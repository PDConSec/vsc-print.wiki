import * as marked from 'marked';


export function escapeText(raw) {
	let result = "";
	const dom = marked.lexer(raw)[0];
	for (const token of dom.tokens) {
		switch (token.type) {
			case "text":
			case "html":
			case "image":
				result += token.text;
				break;
			case "em":
				result += `ESC_EM_OPEN ${token.text} ESC_EM_CLOSE`;
				break;
			case "strong":
				result += `ESC_STRONG_OPEN ${token.text} ESC_STRONG_CLOSE`;
				break;
			case "codespan":
				result += `ESC_CODESPAN_OPEN ${token.text} ESC_CODESPAN_CLOSE`;
				break;
			case "link":
				result += `ESC_LINK_OPEN ${token.text} ESC_LINK_SPLIT ${Buffer.from(token.href, "binary").toString("base64url")} ESC_LINK_CLOSE`;
				break;
			default:
				throw `Markdown processing error - unhandled block token type "${token.type}"`;
		}
	}
	return result;
}
