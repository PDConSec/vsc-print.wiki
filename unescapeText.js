export function unescapeText(escapedText) {
	let result = escapedText;
	result = result.replace(/ESC_EM_OPEN (.*?) ESC_EM_CLOSE/g, (match, text) => `_${text}_`);
	result = result.replace(/ESC_STRONG_OPEN (.*?) ESC_STRONG_CLOSE/g, (match, text) => `**${text}**`);
	result = result.replace(/ESC_CODESPAN_OPEN (.*?) ESC_CODESPAN_CLOSE/g, (match, text) => `\`${text}\``);
	result = result.replace(/ESC_LINK_OPEN (.*?) ESC_LINK_SPLIT (.*?) ESC_LINK_CLOSE/g, (match, caption, encodedUrl) => `[${caption}](${Buffer.from(encodedUrl, 'base64url').toString("binary")})`);
	return result;
}
