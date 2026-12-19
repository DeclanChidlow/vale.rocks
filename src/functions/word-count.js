const SEGMENTERS = new Map();

const EXCLUDED_HTML_RX = /<(script|style|noscript|pre|svg)(?=[\s/>])(?:"[^"]*"|'[^']*'|[^'">])*>[\s\S]*?<\/\1\s*>/gi;
const HTML_COMMENT_RX = /<!--[\s\S]*?-->/g;
const HTML_DECLARATION_RX = /<!DOCTYPE[^>]*>/gi;
const HTML_TAG_RX = /<\/?[a-zA-Z][a-zA-Z0-9-]*(?=[\s/>=])(?:"[^"]*"|'[^']*'|[^'">])*>/g;

const FENCE_OPEN_RX = /^[ \t]*(`{3,}|~{3,})(.*)$/;
const FENCE_CLOSE_RX = /^[ \t]*(`{3,}|~{3,})[ \t]*$/;

const AUTOLINK_RX = /<(?:[a-z][a-z\d+.-]*:\/\/[^>\s]+|[^<>\s@]+@[^<>\s@]+)>/gi;
const LINK_LABEL = String.raw`(?:[^\[\]\\]|\\.|\[(?:[^\[\]\\]|\\.)*\])*`;
const LINK_DESTINATION = String.raw`(?:[^()\\]|\\.|\((?:[^()\\]|\\.)*\))*`;
const INLINE_IMAGE_RX = new RegExp(String.raw`!\[(${LINK_LABEL})\]\(${LINK_DESTINATION}\)`, "g");
const INLINE_LINK_RX = new RegExp(String.raw`\[(?!\^)(${LINK_LABEL})\]\(${LINK_DESTINATION}\)`, "g");
const REFERENCE_IMAGE_RX = new RegExp(String.raw`!\[(${LINK_LABEL})\]\[[^\]]*\]`, "g");
const REFERENCE_LINK_RX = new RegExp(String.raw`\[(?!\^)(${LINK_LABEL})\]\[[^\]]*\]`, "g");
const REFERENCE_DEFINITION_RX = /^[ \t]*\[(?!\^)[^\]]+\]:[ \t]*(?:<[^>\n]+>|\S+)(?:[ \t]+(?:"[^"]*"|'[^']*'|\([^)]*\)))?[ \t]*$/gm;
const FOOTNOTE_RX = /\[\^[^\]\s]+\]/g;

const ENTITY_RX = /&(?:#(\d+)|#x([\da-f]+)|([a-z][\da-z]+));/gi;
const NAMED_ENTITIES = {
	amp: "&",
	apos: "'",
	gt: ">",
	lt: "<",
	nbsp: " ",
	quot: '"',
};

function stripFencedCodeBlocks(text) {
	let output = "";
	let fence = null;

	for (const line of text.split("\n")) {
		if (fence) {
			const close = FENCE_CLOSE_RX.exec(line);
			if (close && close[1][0] === fence[0] && close[1].length >= fence.length) {
				fence = null;
			}
			output += "\n";
			continue;
		}

		const open = FENCE_OPEN_RX.exec(line);
		if (open && !(open[1][0] === "`" && open[2].includes("`"))) {
			fence = open[1];
			output += "\n";
			continue;
		}

		output += `${line}\n`;
	}

	return output;
}

function protectCodeSpans(text) {
	const spans = [];
	let output = "";
	let index = 0;

	while (index < text.length) {
		if (text[index] !== "`") {
			output += text[index++];
			continue;
		}

		let runLength = 1;
		while (text[index + runLength] === "`") runLength++;

		let searchIndex = index + runLength;
		let closingIndex = -1;

		while (searchIndex < text.length) {
			if (text[searchIndex] === "\n") {
				const blankLine = /^[ \t]*\n/.exec(text.slice(searchIndex + 1, searchIndex + 32));
				if (blankLine) break;
			}

			if (text[searchIndex] !== "`") {
				searchIndex++;
				continue;
			}

			let closeRunLength = 1;
			while (text[searchIndex + closeRunLength] === "`") closeRunLength++;

			if (closeRunLength === runLength) {
				closingIndex = searchIndex;
				break;
			}

			searchIndex += closeRunLength;
		}

		if (closingIndex === -1) {
			const run = text.slice(index, index + runLength);
			output += run;
			index += runLength;
			continue;
		}

		spans.push(text.slice(index + runLength, closingIndex));
		output += `\uE000${spans.length - 1}\uE001`;
		index = closingIndex + runLength;
	}

	return { text: output, spans };
}

function restoreCodeSpans(text, spans) {
	return text.replace(/\uE000(\d+)\uE001/g, (_, index) => spans[Number(index)] ?? " ");
}

function decodeEntities(text) {
	return text.replace(ENTITY_RX, (_, decimal, hex, name) => {
		if (decimal !== undefined || hex !== undefined) {
			const codePoint = Number.parseInt(decimal ?? hex, decimal !== undefined ? 10 : 16);
			if (codePoint >= 0 && codePoint <= 0x10ffff && (codePoint < 0xd800 || codePoint > 0xdfff)) {
				return String.fromCodePoint(codePoint);
			}
			return " ";
		}
		return NAMED_ENTITIES[name.toLowerCase()] ?? " ";
	});
}

function stripMarkup(text) {
	const { text: protectedText, spans } = protectCodeSpans(stripFencedCodeBlocks(text));

	const stripped = protectedText
		.replace(HTML_COMMENT_RX, " ")
		.replace(HTML_DECLARATION_RX, " ")
		.replace(EXCLUDED_HTML_RX, " ")
		.replace(REFERENCE_DEFINITION_RX, " ")
		.replace(INLINE_IMAGE_RX, " ")
		.replace(REFERENCE_IMAGE_RX, " ")
		.replace(INLINE_LINK_RX, (_, label) => label)
		.replace(REFERENCE_LINK_RX, (_, label) => label)
		.replace(AUTOLINK_RX, " ")
		.replace(FOOTNOTE_RX, " ")
		.replace(HTML_TAG_RX, " ");

	return restoreCodeSpans(decodeEntities(stripped), spans);
}

function getSegmenter(locale) {
	let segmenter = SEGMENTERS.get(locale);
	if (!segmenter) {
		segmenter = new Intl.Segmenter(locale, { granularity: "word" });
		SEGMENTERS.set(locale, segmenter);
	}
	return segmenter;
}

/**
 * Count words in Markdown, HTML, or plain text.
 *
 * Excludes code blocks, non-content HTML elements, markup, link targets, images, and footnote markers.
 * Counts words in the remaining text using the locale's `Intl.Segmenter` rules.
 *
 * @param {unknown} text
 * @param {string} [locale]
 * @returns {number}
 */
export default function countWords(text, locale = "en-AU") {
	if (text == null) return 0;
	if (typeof text !== "string") text = String(text);

	let count = 0;
	for (const segment of getSegmenter(locale).segment(stripMarkup(text))) {
		if (segment.isWordLike) count++;
	}

	return count;
}
