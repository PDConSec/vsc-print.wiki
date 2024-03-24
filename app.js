import { promises as fsPromises } from "fs";
import * as marked from 'marked';
import axios from 'axios';
import { escapeText } from "./escapeText.js";
import { unescapeText } from "./unescapeText.js";

const test = process.argv.includes("--test");
const updateTranslationCache = !process.argv.includes("--suppress-cache-update");
const flush = process.argv.includes("--flush")

var targetLanguages = JSON.parse(await fsPromises.readFile("./target-language.json"));
if (test) {
	targetLanguages = [targetLanguages[0]];
}

const apiKey = process.env.AZURE_TRANSLATOR_KEY;
const region = process.env.AZURE_TRANSLATOR_REGION;
const translateEndpoint = `https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from=en&to=${targetLanguages.map(language => language.code).join("&to=")}`;
const doc = [];
const sourcePath = process.argv[2];
const translationCache = flush ? {} : JSON.parse(await fsPromises.readFile("./translation-cache.json"));

async function getTranslations(text) {
	if (!translationCache.hasOwnProperty(text)) {
		translationCache[text] = await _getTranslations(text);
	}
	return translationCache[text];
}

async function _getTranslations(text) {
	// console.log(`Cache miss (${text})`);
	if (test) return { "en-GB": text };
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

await doDoc(doc["source"]);

targetLanguages.forEach(async language => {
	let filePath = test ? "out/test.md" : `out/${language.label}.md`;
	await fsPromises.writeFile(filePath, unescapeText(doc[language.code]));
});

const sidebar = '<ul>\n' + targetLanguages.map(tl => `<li><a href="${tl.label}">${tl.label}</a></li>`).join("\n") + "\n</ul>\n";
await fsPromises.writeFile("out/_Sidebar.md", sidebar);

if (updateTranslationCache) await fsPromises.writeFile("translation-cache.json", JSON.stringify(translationCache, undefined, 2));

async function doDoc(markdownSource) {
	const dom = marked.lexer(markdownSource);
	for (const token of dom)
		switch (token.type) {
			case "list":
				token.nestingLevel = 0;
				await doList(token);
				break;
			case "paragraph":
				await doParagraph(token);
				break;
			case "heading":
				await doHeading(token);
				break;
			case "space":
			case "code":
			case "table":
			case "image":
				await doPassthrough(token);
				break;
			default:
				console.log(`unhandled element type "${token.type}"`);
				debugger;
				break;
		}
}

async function doPassthrough(token) {
	targetLanguages.forEach(language => doc[language.code] += token.raw);
}

async function doHeading(token) {
	const escapedEnglish = escapeText(token.text);
	const translations = await getTranslations(escapedEnglish);
	targetLanguages.forEach(language => doc[language.code] +=
		`${"#".repeat(token.depth)} ${translations[language.code]}\n\n`);
}

async function doList(token) {
	let i = token.start;
	for (const item of token.items) {
		item.number = i++;
		await doListItem(item, token);
	}
}

async function doListItem(listItem, list) {
	for (const token of listItem.tokens)
		switch (token.type) {
			case "text":
				const escapedEnglish = escapeText(token.text);
				const translations = await getTranslations(escapedEnglish);
				for (const language of targetLanguages) {
					const code = language.code;
					doc[code] += formBullet(list, listItem.number, translations[code]);
				}
				break;
			case "list":
				token.nestingLevel = list.nestingLevel + 1;
				await doList(token);
				break;
			default:
				console.log(`unhandled list child element type "${list.type}"`);
				debugger;
				break;
		}
}

function formBullet(list, index, text) {
	return `${"\t".repeat(list.nestingLevel)}${list.ordered ? index + "." : "-"} ${text}\n`;
}

async function doParagraph(token) {
	const escapedEnglish = escapeText(token.text);
	const translations = await getTranslations(escapedEnglish);
	targetLanguages.forEach(language => doc[language.code] += translations[language.code]);
}
