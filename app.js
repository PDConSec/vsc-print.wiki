import { promises as fsPromises } from "fs";
import path from 'path';
import * as marked from 'marked';
import axios from 'axios';

var targetLanguages = JSON.parse(await fsPromises.readFile("./target-language.json"));
const apiKey = process.env.AZURE_TRANSLATOR_KEY;
const region = process.env.AZURE_TRANSLATOR_REGION;
const translateEndpoint = `https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from=en&to=${targetLanguages.map(language => language.code).join("&to=")}`;
const doc = [];
const sourcePath = process.argv[2];
const translationCache = JSON.parse(await fsPromises.readFile("./translation-cache.json"));
async function getTranslations(text) {
	if (!translationCache.hasOwnProperty(text)) {
		var foo = await _getTranslations(text);
		translationCache[text] = foo;
	}
	await fsPromises.writeFile("translation-cache.json", JSON.stringify(translationCache, undefined, 2));
	return translationCache[text];
}

async function _getTranslations(text) {
	console.log(`Cache miss (${text})`);
	if (targetLanguages.includes("en"))
		return { "en": text };
	const translations = {};
	const response = await axios.post(
		translateEndpoint,
		[{ text }],
		{
			headers: {
				'Ocp-Apim-Subscription-Key': apiKey,
				'Ocp-Apim-Subscription-Region': region,
				'Content-Type': 'application/json',
			},
		}
	);
	for (var entry of response.data[0]?.translations) {
		translations[entry.to] = entry.text
			.replace(/\\u0027/g, "'");
	}
	return translations;
}

doc["source"] = await fsPromises.readFile(sourcePath, "utf8");
targetLanguages.forEach(language => doc[language.code] = "");

const tokens = marked.lexer(doc["source"]);
let xlat;
for (const token of tokens) {
	switch (token.type) {
		case "list":
			for (let index = 0; index < token.items.length; index++) {
				const item = token.items[index];
				let indent = item.raw.match(/^(\s*)/)[1];
				let bullet = item.raw.match(/^\s*(\S+)/)[1];
				xlat = await getTranslations(item.text);
				targetLanguages.forEach(language => doc[language.code] += `${indent}${bullet} ${xlat[language.code]}\n`);
			}
			break;
		case "heading":
			xlat = await getTranslations(token.text);
			targetLanguages.forEach(language => {
				let hdg = `${"#".repeat(token.depth)} ${xlat[language.code]}\n\n`
				doc[language.code] += hdg;
			});
			break;
		case "paragraph":
			for (var t of token.tokens)
				switch (t.type) {
					case "text":
						xlat = await getTranslations(t.text);
						targetLanguages.forEach(language => doc[language.code] += xlat[language.code]);
						break;
					case "em":
						xlat = await getTranslations(t.text);
						targetLanguages.forEach(language => doc[language.code] += `_${xlat[language.code]}_`);
						break;
					case "strong":
						xlat = await getTranslations(t.text);
						targetLanguages.forEach(language => doc[language.code] += `**${xlat[language.code]}**`);
						break;
					case "codespan":
						xlat = await getTranslations(t.text);
						targetLanguages.forEach(language => doc[language.code] += `\`${xlat[language.code]}\``);
						break;
					case "link":
						xlat = await getTranslations(t.text);
						targetLanguages.forEach(language => doc[language.code] += `[${xlat[language.code]}](${t.href})`);
						break;
					case "html":
					case "image":
						targetLanguages.forEach(language => doc[language.code] += t.raw); //passthrough
						break;
					default:
						throw `Markdown processing error - unhandled inline token type "${t.type}"`;
				}
			break;
		case "space":
		case "code":
			targetLanguages.forEach(language => doc[language.code] += token.raw);
			break;
		case "table":
			targetLanguages.forEach(language => doc[language.code] += token.raw); //passthrough
			break;
		default:
			throw `Markdown processing error - unhandled block token type "${token.type}"`;
	}
}

targetLanguages.forEach(async language => {
	let filePath = `${language.label}.md`; // addLanguageIdentifierToFilePath(sourcePath, language);
	await fsPromises.writeFile(filePath, doc[language.code]);
});

const sidebar = "<ul>\n" + targetLanguages.map(tl => `<li><a href="${tl.label}.md">${tl.label}</a></li>`).join("\n") + "\n</ul>\n";
await fsPromises.writeFile("_Sidebar.md", sidebar);

