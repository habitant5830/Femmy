// node_modules/marked/lib/marked.esm.js
function we() {
  return { async: false, breaks: false, extensions: null, gfm: true, hooks: null, pedantic: false, renderer: null, silent: false, tokenizer: null, walkTokens: null };
}
var W = we();
function ht(i2) {
  W = i2;
}
var Pe = { exec: () => null };
function me(i2) {
  let e = [];
  return (n) => {
    let t = Math.max(0, Math.min(3, n - 1)), r = e[t];
    return r || (r = i2(t), e[t] = r), r;
  };
}
var Kt = /(^|[^\[])\^/g;
function x(i2, e = "") {
  let n = typeof i2 == "string" ? i2 : i2.source, t = { replace: (r, s) => {
    let o = typeof s == "string" ? s : s.source;
    return o = o.replace(Kt, "$1"), n = n.replace(r, o), t;
  }, getRegex: () => new RegExp(n, e) };
  return t;
}
var gt = ((i2 = "") => {
  try {
    return !!new RegExp("(?<=1)(?<!1)" + i2);
  } catch {
    return false;
  }
})();
var Xt = /(?!-[ \t])(?:\|[ \t]*)?:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*(?:\|[ \t]*)?/;
var Vt = x(/^ *([^\n ][^\n]*)\n {0,3}(delimiter)/).replace("delimiter", Xt).getRegex();
var ft = /\[[\t\fxX\p{Z}]\]/u;
var Yt = { codeRemoveIndent: /^(?: {0,3}\t| {1,4})/gm, codeTrailingBlankLine: /\n[ \t]+$/, listInterruptsParagraph: /^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/, indentCodeCompensation: /^( {1,3})(?:`{3}|~{3})/, beginningSpace: /^[ \t]{1,3}/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, endingSpaceTabChar: /[ \t]$/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, leadingSpaceTab: /^[ \t]+/, leadingSpaceTabGlobal: /^[ \t]+/gm, multipleSpaceGlobal: /\s+/g, multipleSpaceTabGlobal: /[ \t\r\n]+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, textIndentedContinuation: /^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, blockquoteMarkerWhitespace: /^( {0,3}>)(\t[ \t]*)/gm, blockquoteFenceOpen: /^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/, blockquoteFenceClose: /^ {0,3}(`{3,}|~{3,})[ \t]*$/, blockquoteListItemStart: /^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/, nestedBlockMarker: /^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/, onlyMarkers: /^[-*+>\d.) \t]*[-*+>.)][ \t]*$/, listSetextUnderline: /^ {0,3}(?:=+|-+)[ \t]*$/, setextContinuationIndent: /\n[ \t]+/g, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: x(/^marker[ \t]+\S/, "u").replace("marker", ft).getRegex(), listReplaceTask: x(/^marker[ \t]+/, "u").replace("marker", ft).getRegex(), listTaskCheckbox: ft, anyLine: /\n.*\n/, hrefBrackets: /^<([^\n]*)>$/, tableHeader: x(/^header(?:\n|$)/).replace("header", Vt).getRegex(), tableDelimiter: /[:|]/, tableDelimiterRow: x(/^(?=[- \t]*[:|])[ \t]*delimiter$/).replace("delimiter", Xt).getRegex(), tableContent: /[^ \t\r\n]/, tableRowBlankLine: /\n[ \t]*$/, tableAlignChars: /^\||\|[ \t]*$/g, tableAlignRight: /^[ \t]*-+:[ \t]*$/, tableAlignCenter: /^[ \t]*:-+:[ \t]*$/, tableAlignLeft: /^[ \t]*:-+[ \t]*$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}\p{M}\p{Cf}]/u, backtickRunOrEscape: /`+|\\([\p{P}\p{S}])/gu, numericCharacterReference: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/, numericCharacterReferenceOrAmpersand: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, caret: Kt, percentDecode: /%25/g, unchangedUrl: /^[\w\-.!~*'();/?:@&=+$,#%]*$/, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (i2) => new RegExp(`^( {0,3}${i2})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: me((i2) => new RegExp(`^ {0,${i2}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)), hrRegex: me((i2) => new RegExp(`^ {0,${i2}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)), fencesBeginRegex: me((i2) => new RegExp(`^ {0,${i2}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)), headingBeginRegex: me((i2) => new RegExp(`^ {0,${i2}}#{1,6}(?:[ \\t\\n]|$)`)), pedanticHeadingBeginRegex: me((i2) => new RegExp(`^ {0,${i2}}#`)), htmlBeginRegex: me((i2) => new RegExp(`^ {0,${i2}}(?:</?(?:${mt})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`, "i")), blockquoteBeginRegex: me((i2) => new RegExp(`^ {0,${i2}}>`)), nestedContainerMarkers: /^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/, nestedListMarkerSpace: /^([*+-]|\d{1,9}[.)])[ \t]+/, listTextInterrupt: /^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/, orderedListText: /^ {0,3}\d{1,9}[.)][ \t]+[^ \t\n]/ };
var Kn = /^(?:[ \t]*(?:\n|$))+/;
var Xn = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/;
var Vn = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/;
var Ze = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/;
var Yn = /^ {0,3}(#{1,6})(?=[ \t\n]|$)([^\n]*)(?:\n+|$)/;
var pe = / {0,3}#{1,6}(?:[ \t\n]|$)/;
var Jt = / {0,3}(?:[*+-]|\d{1,9}[.)])/;
var mt = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul";
var xt = x(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", mt).getRegex();
var en = /^(?!bull |blockCode|fences|blockquote|heading|html)((?:lineChar|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/;
var Se = (i2, e, n = Yt.listInterruptsParagraph) => x(i2).replace(/listInterrupt/g, n).replace(/bull/g, Jt).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, e).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g, xt).getRegex();
var Jn = Se(x(en).replace("lineChar", /[^\n]/).getRegex(), pe);
var er = /^(?!listInterrupt|fences|blockquote|heading|html)((?:[^\n]|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/;
var tr = /^(?:bull |blockCode)/;
var nr = /^(?:[ \t]*(?:\n|$)|listInterrupt|fences|blockquote|heading|hr|html)/;
var rr = /\n(?:[ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html)/;
var w = { ...Yt, lheadingStartBlocker: Se(tr, pe), lheadingLineInterrupt: Se(nr, pe), lheadingContInterrupt: Se(rr, pe) };
var tn = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/;
var sr = /^[^\n]+/;
var bt = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/;
var ir = x(/^ {0,3}\[(label)\]:[ \t]*(?:\n[ \t]*)?([^<\x00-\x20\x7f][^\x00-\x20\x7f]*|<(?:\\.|[^\n<>\\])*>)(?:(?:[ \t]+(?:\n[ \t]*)?|[ \t]*\n[ \t]*)(title))?[ \t]*(?:\n+|$)/).replace("label", bt).replace("title", /(?:"(?:\\[^\n]|\\(?=\n)|[^"\\\n]|\n(?![ \t]*\n))*"|'(?:\\[^\n]|\\(?=\n)|[^'\\\n]|\n(?![ \t]*\n))*'|\((?:\\[^\n]|\\(?=\n)|[^()\\\n]|\n(?![ \t]*\n))*\))/).getRegex();
var or = x(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g, Jt).getRegex();
var Rt = /<!--(?:-?>|[\s\S]*?(?:-->|$))/;
var nn = /[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/;
var ar = x("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</(?:script|pre|style|textarea)>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<(?=\\?)[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*[ \\t]*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", Rt).replace("tag", mt).replace("attribute", nn).getRegex();
var Ue = (i2, e = pe, n = false) => x(tn).replace("hr", Ze).replace("heading", e).replace("|lheading", "").replace(n ? "table" : "|table", n ? w.tableHeader : "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", i2).replace("html", xt).getRegex();
var rn = Ue(w.listInterruptsParagraph);
var sn = Ue(w.listInterruptsParagraph, pe, true);
function on(i2) {
  return i2 === sn ? rn : i2;
}
var Ot = / {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/;
var lr = Ue(Ot);
var Ut = / {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/;
var an = (i2) => x(/^(first)(?:next)*/).replace("first", x(Ut).replace("blank", /[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next", x(Ut).replace("blank", /[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g, i2).getRegex();
var ur = an(lr);
var Tt = { blockquote: ur, code: Xn, def: ir, fences: Vn, heading: Yn, hr: Ze, html: ar, lheading: Jn, lheadingAfterDef: Se(er, pe), list: or, newline: Kn, paragraph: rn, table: Pe, text: sr };
var cr = x(/ {0,3}<(?:(?!(?:script|pre|style|textarea)(?![a-z0-9-]))[a-z][a-z0-9-]*(?:attribute)*?[ \t]*\/?|\/[a-z][a-z0-9-]*[ \t]*)>[ \t]*(?:\n|$)/, "i").replace("attribute", nn).getRegex();
var pr = x(/^header(?:\n((?:(?![ \t]*\n|hr|heading|blockquote|code|fences|list|html|tagLine)[^\n]*(?:\n|$))*)\n*|$)/, "i").replace("header", Vt).replace("hr", Ze).replace("heading", pe).replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", Ot).replace("html", xt).replace("tagLine", cr).getRegex();
var dr = { ...Tt, table: pr, paragraph: sn };
var ln = / {0,3}#{1,6}(?:\s|$)/;
var hr = Se(x(en).replace("lineChar", /./).getRegex(), ln, /bull /);
var fr = { ...Tt, blockquote: an(Ue(Ot, ln)), html: x(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment", Rt).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: Pe, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: x(tn).replace("hr", Ze).replace("heading", ` *#{1,6} *[^
]`).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("lheading", hr).getRegex() };
var gr = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/;
var kr = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/;
var un = /^( {2,}|\\)\n(?![ \t\n]*$)[ \t]*/;
var mr = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/;
var le = /[\p{P}\p{S}]/u;
var ye = /[\s\p{P}\p{S}]/u;
var Ce = /[^\s\p{P}\p{S}]/u;
var xr = x(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, ye).getRegex();
var br = /[\p{Pi}\p{Ps}"']/u;
var cn = /(?!~)[\p{P}\p{S}]/u;
var Rr = /(?!~)[\s\p{P}\p{S}]/u;
var Or = /(?:[^\s\p{P}\p{S}]|~)/u;
var Tr = x(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", gt ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )(?:[^<>]*?>|(?=[^<>]*<))/).getRegex();
var pn = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/;
var wr = x(pn, "u").replace(/punct/g, le).getRegex();
var Pr = x(pn, "u").replace(/punct/g, cn).getRegex();
var Sr = /^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/;
var yr = x(Sr, "u").replace(/openQuote/g, br).replace(/punct/g, le).getRegex();
var dn = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)";
var Cr = x(dn, "gu").replace(/notPunctSpace/g, Ce).replace(/punctSpace/g, ye).replace(/punct/g, le).getRegex();
var Ir = x(dn, "gu").replace(/\(\?=\[\\s\]\|\$\)/g, "(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g, "(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g, `(?=~*${Ce.source})`).replace(/\(\?=punct\)/g, "(?=~*punct)").replace(/notPunctSpace/g, Or).replace(/punctSpace/g, Rr).replace(/punct/g, cn).getRegex();
var Lr = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)";
var _r = x(Lr, "gu").replace(/notPunctSpace/g, Ce).replace(/punctSpace/g, ye).replace(/punct/g, le).getRegex();
var Ar = x("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, Ce).replace(/punctSpace/g, ye).replace(/punct/g, le).getRegex();
var Er = "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)";
var $r = x(Er, "gu").replace(/notPunctSpace/g, Ce).replace(/punctSpace/g, ye).replace(/punct/g, le).getRegex();
var Mr = x(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, le).getRegex();
var Br = "^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)";
var Hr = x(Br, "gu").replace(/notPunctSpace/g, Ce).replace(/punctSpace/g, ye).replace(/punct/g, le).getRegex();
var Dr = /\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/g;
var zr = x(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, "gu").replace(/punct/g, le).getRegex();
var qr = x(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex();
var Fr = x(Rt).replace("(?:-->|$)", "-->").getRegex();
var jr = x("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z][\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", Fr).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex();
var hn = /\[(?:\\[\s\S]|[^\[\]\\])*\]/;
var Ge = x(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets", hn).getRegex();
var Qe = /\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/;
var Nr = x(/\((?:char)*\)/).replace("char", Qe).getRegex();
var vr = x(/\((?:char|p1)*\)/).replace("char", Qe).replace("p1", Nr).getRegex();
var Wr = x(/\((?:char|p2)*\)/).replace("char", Qe).replace("p2", vr).getRegex();
var Gr = x(/(?!<)(?:char|p3)+/).replace("char", Qe).replace("p3", Wr).getRegex();
var Zr = x(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label", Ge).replace("href", x(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref", Gr).getRegex()).replace("title", /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex();
var Ur = x(/^!?\[(label)\]\[(ref)\]/).replace("label", Ge).replace("ref", bt).getRegex();
var Qr = x(/^!?\[(ref)\](?:\[\])?/).replace("ref", bt).getRegex();
var Qt = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/;
var Kr = x(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets", hn).getRegex();
var Xr = x("reflink|nolink(?!\\()", "g").replace("reflink", x(/^!?\[(label)\]\[(ref)\]/).replace("label", Kr).replace("ref", Qt).getRegex()).replace("nolink", x(/^!?\[(ref)\](?:\[\])?/).replace("ref", Qt).getRegex()).getRegex();
var wt = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/;
var Vr = /(?:[\w-]|\\[-_])/;
var Yr = /\\?\.(?=[a-zA-Z0-9])/;
var Pt = x(/(?:char+dot)+char*[a-zA-Z0-9](?!char|dot)/).replace(/char/g, Vr).replace(/dot/g, Yr).getRegex();
var Jr = x(/(?:[A-Za-z0-9._+-]|\\[._+-])+(@)domain/).replace("domain", Pt).getRegex();
var es = x(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g, /(?:[A-Za-z0-9._+-]|\\[._+-])+@domain/).replace(/domain/g, Pt).getRegex();
var St = { anyPunctuation: Dr, anyPunctuationOutsideCode: zr, autolink: qr, blockSkip: Tr, br: un, code: kr, del: Pe, delLDelim: Pe, delRDelim: Pe, emStrongLDelim: wr, emStrongRDelimAst: Cr, emStrongRDelimUnd: Ar, escape: gr, link: Zr, nolink: Qr, punctuation: xr, reflink: Ur, reflinkSearch: Xr, tag: jr, text: mr, url: Pe };
var ts = { ...St, emStrongLDelim: yr, emStrongRDelimAst: _r, emStrongRDelimUnd: $r, link: x(/^!?\[(label)\]\((.*?)\)/).replace("label", Ge).getRegex(), reflink: x(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Ge).getRegex() };
var ns = /(?:[\w-]+\.){0,10}?[a-zA-Z0-9-]*_(?:[\w-]*\.[\w-]+|[\w-]+|(?=[^\s<]))(?!\.?[\w-])/;
function fn(i2) {
  return x(/^(?:emailHead[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|emailAhead[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)emailTail)))/).replace("emailHead", i2 ? /[A-Za-z0-9.+-]+(?=@)|/ : "").replace("emailAhead", i2 ? /(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|/ : "").replace("emailTail", i2 ? /|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)/ : "").replace("protocolStart", gt ? "(?<![a-zA-Z])" : "").replace("protocol", wt).replace(/emailProtocol/g, /(?:mailto|xmpp):/).replace("wwwStart", gt ? "(?<![^\\s*_~(])www\\." : "www\\.").getRegex();
}
function gn(i2) {
  return x(i2).replace(/\{2,\}/g, "*").getRegex();
}
var Ae = { ...St, emStrongRDelimAst: Ir, emStrongLDelim: Pr, delLDelim: Mr, delRDelim: Hr, url: x(/^emailProtocol|^((?:protocol):\/\/|www\.)(?!invalidDomain)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("invalidDomain", ns).replace("emailProtocol", es).replace("protocol", wt).replace("email", Jr).getRegex(), del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: fn(true) };
var kn = { ...Ae, br: x(un).replace("{2,}", "*").getRegex(), text: gn(Ae.text) };
var kt = { bare: x(/(^|[^A-Za-z0-9._+\\-]|\\(?![._+-]))(?:[A-Za-z0-9._+-]|\\[._+-])+(?=@domain)/, "g").replace("domain", Pt).getRegex(), urlStart: x(/^(?:(?:protocol):\/\/|www\.[a-zA-Z0-9-]|(?:mailto|xmpp):)/).replace("protocol", wt).getRegex(), text: fn(false) };
var rs = { ...kt, text: gn(kt.text) };
function mn(i2) {
  if (i2.url === Ae.url) {
    if (i2.text === Ae.text) return kt;
    if (i2.text === kn.text) return rs;
  }
}
var de = { normal: Tt, gfm: dr, pedantic: fr };
var G = { normal: St, gfm: Ae, breaks: kn, pedantic: ts };
var ss = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
var xn = (i2) => ss[i2];
function N(i2, e) {
  if (e) {
    if (w.escapeTest.test(i2)) return i2.replace(w.escapeReplace, xn);
  } else if (w.escapeTestNoEncode.test(i2)) return i2.replace(w.escapeReplaceNoEncode, xn);
  return i2;
}
function On(i2) {
  return w.numericCharacterReference.test(i2) ? i2.replace(w.numericCharacterReferenceOrAmpersand, (e, n, t) => {
    if (n === void 0 && t === void 0) return "&amp;";
    let r = n === void 0 ? Number.parseInt(t, 16) : Number.parseInt(n, 10);
    return r === 0 || r > 1114111 || r >= 55296 && r <= 57343 ? "\uFFFD" : r === 38 ? "&amp;" : String.fromCodePoint(r);
  }) : i2;
}
function yt(i2) {
  if (w.unchangedUrl.test(i2)) return i2;
  try {
    i2 = encodeURI(i2).replace(w.percentDecode, "%");
  } catch {
    return null;
  }
  return i2;
}
function is(i2) {
  let e = [], n = 0;
  for (let t = i2.indexOf("|"); t !== -1; t = i2.indexOf("|", t + 1)) {
    let r = t;
    for (; r > n && i2[r - 1] === "\\"; ) r--;
    (t - r) % 2 || (e.push(i2.slice(n, t)), n = t + 1);
  }
  return e.push(i2.slice(n)), e;
}
function Ke(i2, e) {
  let n = i2.includes("\\|"), t = n ? is(i2) : i2.split("|");
  if (w.tableContent.test(t[0]) || t.shift(), t.length > 0 && !w.tableContent.test(t[t.length - 1]) && t.pop(), e) for (t.length > e && (t.length = e); t.length < e; ) t.push("");
  for (let r = 0; r < t.length; r++) {
    let s = t[r], o = s.search(w.tableContent);
    if (o === -1) {
      t[r] = "";
      continue;
    }
    let a = s.length;
    for (; !w.tableContent.test(s[a - 1]); ) a--;
    let l = s.slice(o, a);
    t[r] = n ? l.replace(w.slashPipe, "|") : l;
  }
  return t;
}
function Y(i2, e) {
  let n = i2.length;
  for (; n > 0 && i2[n - 1] === e; ) n--;
  return i2.slice(0, n);
}
function xe(i2) {
  let e = i2.length;
  for (; e > 0; ) {
    let n = i2.charCodeAt(e - 1);
    if (n !== 32 && n !== 9 && n !== 10) break;
    e--;
  }
  return i2.slice(0, e);
}
function Ct(i2) {
  let e = i2.length;
  for (; e > 0; ) {
    let t = i2.charCodeAt(e - 1);
    if (t !== 32 && t !== 9 && t !== 10) break;
    e--;
  }
  let n = i2.indexOf(`
`, e);
  return n === -1 ? i2 : e === 0 ? "" : i2.indexOf(`
`, n + 1) === -1 ? i2 : i2.slice(0, n);
}
function Ie(i2, e = false) {
  let n = e ? w.multipleSpaceGlobal : w.multipleSpaceTabGlobal, t = i2.trim().replace(n, " ").toLowerCase();
  return t.includes("\u0131") ? t.split("\u0131").map((r) => r.toUpperCase().toLowerCase()).join("\u0131") : t.toUpperCase().toLowerCase();
}
function It(i2, e) {
  if (i2.indexOf(e[0]) === -1 && i2.indexOf(e[1]) === -1) return -1;
  let n = 0;
  for (let t = 0; t < i2.length; t++) if (i2[t] === "\\") t++;
  else if (i2[t] === e[0]) n++;
  else if (i2[t] === e[1] && (n--, n < 0)) return t;
  return n > 0 ? -2 : -1;
}
var os = `?!.,:*_'"~`;
function as(i2) {
  return i2 >= 48 && i2 <= 57 || i2 >= 65 && i2 <= 90 || i2 >= 97 && i2 <= 122;
}
function bn(i2, e, n, t) {
  let r = 0;
  for (let s = 0; s < e; s++) i2[s] === n ? r-- : i2[s] === t && r++;
  return r;
}
function Tn(i2) {
  let e = i2.length, n, t;
  for (; e > 0; ) {
    let r = i2[e - 1];
    if (r === ")") {
      if (n ??= bn(i2, e, "(", ")"), n <= 0) break;
      n--, e--;
    } else if (r === "]") {
      if (t ??= bn(i2, e, "[", "]"), t <= 0) break;
      t--, e--;
    } else if (r === ";") {
      let s = e - 2;
      for (; s >= 0 && as(i2.charCodeAt(s)); ) s--;
      e = s >= 0 && s < e - 2 && i2[s] === "&" ? s : e - 1;
    } else if (os.includes(r)) e--;
    else break;
  }
  return e;
}
var ue = /* @__PURE__ */ new WeakMap();
var Lt = 0;
function _t(i2) {
  let e = { "*": -1, _: -1 }, n = -1, t = i2.length;
  for (let r = 0; r < t; r++) {
    let s = i2[r];
    if (s !== "*" && s !== "_" && s !== "~") continue;
    let o = r === 0 ? `
` : i2[r - 1], a = r + 1;
    for (; a < t && i2[a] === s; ) a++;
    o !== " " && o !== "	" && o !== `
` && o !== "\r" && o !== "\f" && (s === "~" ? n = r : e[s] = r), r = a - 1;
  }
  return { maskedSrc: i2, lastPossibleEmStrongCloserIndex: e, lastPossibleDelCloserIndex: n };
}
function Rn(i2) {
  let e = { "*": [], _: [] }, n = { "*": [], _: [] }, t = i2.length;
  for (let s = 0; s < t; s++) {
    let o = i2[s];
    if (o !== "*" && o !== "_") continue;
    let a = s === 0 ? `
` : i2[s - 1], l = s + 1;
    for (; l < t && i2[l] === o; ) l++;
    a !== " " && a !== "	" && a !== `
` && a !== "\r" && a !== "\f" && (e[o].push(s), n[o].push(l - s)), s = l - 1;
  }
  let r = { "*": [], _: [] };
  for (let s of ["*", "_"]) {
    let o = n[s], a = new Array(o.length), l = 0;
    for (let c = o.length - 1; c >= 0; c--) l += o[c], a[c] = l;
    r[s] = a;
  }
  return { closerRunStarts: e, closerCharSuffix: r };
}
function wn(i2, e, n, t) {
  let r = e === void 0 ? {} : _t(e);
  n && (r.tag = n), t && (r.code = t, Lt++);
  let s = ue.get(i2);
  s ? s.push(r) : ue.set(i2, [r]);
}
function Pn(i2) {
  let e = ue.get(i2);
  e && (e.pop()?.code && Lt--, e.length === 0 && ue.delete(i2));
}
function Xe(i2, e, n) {
  let t = ue.get(i2)?.at(-1);
  return t?.maskedSrc === e ? t.lastPossibleEmStrongCloserIndex[n] : _t(e).lastPossibleEmStrongCloserIndex[n];
}
function Sn(i2, e, n, t) {
  let r = ue.get(i2)?.at(-1), s;
  r && r.maskedSrc === e ? (r.closerRunIndex || (r.closerRunIndex = Rn(e)), s = r.closerRunIndex) : s = Rn(e);
  let o = s.closerRunStarts[n], a = 0, l = o.length;
  for (; a < l; ) {
    let c = a + l >>> 1;
    o[c] < t ? a = c + 1 : l = c;
  }
  return a < o.length ? s.closerCharSuffix[n][a] : 0;
}
function Ve(i2, e) {
  let n = ue.get(i2)?.at(-1);
  return n?.maskedSrc === e ? n.lastPossibleDelCloserIndex : _t(e).lastPossibleDelCloserIndex;
}
function At(i2, e) {
  let n = ue.get(i2)?.at(-1)?.tag;
  return n && n.currentSrc === e ? n : void 0;
}
function Ee(i2, e) {
  let n = i2.lastGt ??= i2.src.lastIndexOf(">");
  if (n <= e) return false;
  let t = i2.src, r = t.charCodeAt(e + 1);
  return r === 63 ? (i2.lastPiEnd ??= t.lastIndexOf("?>")) >= e + 2 : r === 33 ? t.charCodeAt(e + 2) === 45 && t.charCodeAt(e + 3) === 45 ? (i2.lastCommentEnd ??= t.lastIndexOf("-->")) >= e + 2 : t.startsWith("<![CDATA[", e) ? (i2.lastCdataEnd ??= t.lastIndexOf("]]>")) >= e + 9 : n >= e + 3 : true;
}
function yn(i2, e) {
  if (Lt === 0) return;
  let n = ue.get(i2)?.at(-1)?.code;
  return n && n.currentSrc === e ? n : void 0;
}
function Ye(i2, e) {
  let n = e;
  for (; i2.charCodeAt(n) === 96; ) n++;
  return n - e;
}
function Je(i2, e, n) {
  for (; (e = i2.indexOf("`", e)) !== -1; ) {
    let t = Ye(i2, e);
    if (t === n) return e;
    e += t;
  }
  return -1;
}
function $e(i2, e = 0) {
  let n = e, t = "";
  for (let r of i2) if (r === "	") {
    let s = 4 - n % 4;
    t += " ".repeat(s), n += s;
  } else t += r, n++;
  return t;
}
function Et(i2, e, n) {
  let t = n.blockquoteFenceClose.exec(i2)?.[1];
  return t && t[0] === e[0] && t.length >= e.length;
}
function Cn(i2, e) {
  let n = 0, t = 0;
  for (; i2[t] === " " || i2[t] === "	"; ) {
    let r = i2[t] === "	" ? 4 - n % 4 : 1;
    if (n + r > e) return n < e ? " ".repeat(n + r - e) + i2.slice(t + 1) : i2.slice(t);
    n += r, t++;
  }
  return i2.slice(t);
}
function In(i2) {
  let e = "", n = 0;
  for (let t = 0; t < i2.length; t++) {
    let r = i2[t], s = "", o = 0, a = 0, l = 0, c = 0, d = 0;
    for (; d < r.length && l < c + 4; d++) if (r[d] === " " || r[d] === "	") l += r[d] === " " ? 1 : 4 - l % 4;
    else if (r[d] === ">" && (!e || o < n)) s += " ".repeat(l - s.length) + ">", l++, o++, a = d + 1, c = l + +(r[a] === " " || r[a] === "	");
    else break;
    o !== n && (e = "");
    let p = o ? s + " ".repeat(l - s.length) + r.slice(d) : r, f = p.slice(c);
    if (e) {
      if (!Et(f, e, w)) {
        r[a] === "	" && s.length % 4 !== 3 && (s += " ".repeat(4 - s.length % 4), a++), i2[t] = s + r.slice(a);
        continue;
      }
      e = "";
    } else {
      if (w.blockquoteListItemStart.test(f)) break;
      e = w.blockquoteFenceOpen.exec(f)?.[1] ?? "", n = o;
    }
    i2[t] = p;
  }
}
var at = G.normal.tag;
var $t = G.normal.autolink;
var Dn = G.normal.code;
var Mt = G.normal.anyPunctuationOutsideCode;
function zn(i2, e, n, t) {
  if (n === Dn) {
    let s = Ye(i2, e);
    if (!t.has(s)) {
      let o = Je(i2, e + s, s);
      if (o !== -1) return o + s - 1;
      t.add(s);
    }
    return e + s - 1;
  }
  let r = n.exec(i2.slice(e));
  return r ? e + r[0].length - 1 : e;
}
function ls(i2, e) {
  if (!i2.includes("\\") || !i2.includes("\\[") && !i2.includes("\\]")) return i2;
  let n = "", t = 0, r;
  for (let s = 0; s < i2.length; s++) {
    if (i2[s] === "\\" && i2[s + 1] !== void 0) {
      (i2[s + 1] === "[" || i2[s + 1] === "]") && (n += i2.slice(t, s) + i2[s + 1], t = s + 2), s++;
      continue;
    }
    i2[s] === "`" && (s = zn(i2, s, e.inline.code, r ??= /* @__PURE__ */ new Set()));
  }
  return t === 0 ? i2 : n + i2.slice(t);
}
function Ln(i2, e, n, t, r) {
  let s = e.href, o = e.title || null, a = ls(i2[1], r), l = i2[0].charAt(0) === "!", c = t.state.inLink, d = t.state.linkEmitted, p = t.state.inRawBlock;
  t.state.inLink = true, t.state.linkEmitted = false;
  let f, b = false, h = false;
  try {
    f = t.inlineTokens(i2[1]), b = t.state.linkEmitted, h = true;
  } finally {
    t.state.linkEmitted = d, t.state.inLink = c, (l || !h) && (t.state.inRawBlock = p);
  }
  if (!l) {
    if (b) {
      t.state.inRawBlock = p;
      return;
    }
    t.state.linkEmitted = true;
  }
  return { type: l ? "image" : "link", raw: n, href: s, title: o, text: a, tokens: f };
}
function us(i2, e, n, t) {
  let r = n.other.indentCodeCompensation.exec(i2);
  if (r === null) return e;
  let s = r[1].length;
  return e.split(`
`).map((o) => {
    let a = n.other.beginningSpace.exec(o);
    if (a === null) return o;
    let [l] = a, c = l.indexOf("	");
    if (c !== -1 && c < s) {
      if (t) return " ".repeat(4 - s) + o.slice(c + 1);
      if (i2[s] === "~") return o;
    }
    return o.slice(Math.min(l.length, s));
  }).join(`
`);
}
function et(i2, e, n) {
  return i2.includes("	") ? i2.replace(n.leadingSpaceTab, (t) => $e(t, e)) : i2;
}
function tt(i2) {
  let e = i2.indexOf(`
`);
  return e < 0 ? i2 : i2.slice(0, e);
}
function nt(i2, e, n) {
  let t = e.listTextInterrupt.exec(i2);
  return !t || n && t[0] === "|";
}
function _n(i2, e, { other: n }) {
  if (i2 === "?") return i2;
  if (i2) return Et(e, i2, n) ? "" : i2;
  let t = 0;
  for (; t < 3 && e[t] === " "; ) t++;
  return e[t] === "<" || e[t] === ">" || n.blockquoteListItemStart.test(e) ? "?" : e[t] !== "`" && e[t] !== "~" ? "" : n.blockquoteFenceOpen.exec(e)?.[1] ?? "";
}
function cs(i2, e, n, t, r) {
  let s = n.split(`
`), o = 0, a = 0;
  for (let l of i2) {
    if (!e.startsWith(l.raw, o)) return;
    let c = a, d = l.raw.split(`
`);
    if (o += l.raw.length, a += d.length - 1, l.type !== "code" || l.codeBlockStyle === "indented") continue;
    let p = d.at(-1) ? d : d.slice(0, -1), f = r.blockquoteFenceOpen.exec(p[0])?.[1], b = r.blockquoteFenceClose.exec(p.at(-1))?.[1];
    if (!f) continue;
    let h = r.indentCodeCompensation.exec(l.raw)?.[1].length ?? 0, P = s.slice(c + 1, c + p.length - (b?.[0] === f[0] && b.length >= f.length ? 1 : 0));
    if (!P.some((u) => u.includes("	"))) continue;
    let m = P.map((u) => Cn(u, t + h)).join(`
`);
    l.text = !m || m.endsWith(`
`) ? m + `
` : m;
  }
}
function An(i2, e, n) {
  let t = i2, r = 0, s = i2.startsWith(" >") ? 1 : 0, o = true, a;
  for (; !e.test(t) && (a = n.other.nestedBlockMarker.exec(t)); ) {
    let c = i2.length - t.length + a[0].search(n.other.nonSpaceChar);
    o && (r += c - s, s = c), o = i2[c] !== ">", t = t.slice(a[0].length), o || (s = i2.length - t.length);
  }
  let l = i2.search(n.other.nonSpaceChar);
  return l > 1 && i2[l] === ">" ? [t, -1] : [t, o ? r + i2.length - t.length + t.search(n.other.nonSpaceChar) - s : r];
}
function En(i2, e) {
  return e.orderedListText.test(i2) && !e.listInterruptsParagraph.test(i2);
}
function ps(i2, e, n) {
  let t = "", r;
  for (; r = n.other.nestedListMarkerSpace.exec(i2); ) {
    let s = $e(r[0], e);
    if (t += s, e += s.length, i2 = i2.slice(r[0].length), s.length - r[1].length > 4) break;
  }
  return t + i2;
}
function $n(i2, e, n, t, r) {
  if (!e.includes("<")) return false;
  let s = t.inline.tag === at, o = t.inline.autolink === $t, a = s || o ? At(r, i2) ?? { src: i2, currentSrc: i2 } : void 0, l = a ? a.src.length - i2.length : 0, c = a ? a.lastGt ??= a.src.lastIndexOf(">") : 0;
  if (s && o && c <= l + n) return false;
  let d;
  for (let p = 0; p < e.length; p++) {
    if (e[p] === "\\") {
      p++;
      continue;
    }
    if (e[p] === "`") {
      p = zn(e, p, t.inline.code, d ??= /* @__PURE__ */ new Set());
      continue;
    }
    if (e[p] !== "<") continue;
    let f = l + n + p;
    if (s && o && c <= f) return false;
    let b = i2.slice(n + p), h = (!s || Ee(a, f) ? t.inline.tag.exec(b) : null) || (!o || c > f ? t.inline.autolink.exec(b) : null);
    if (h) {
      if (h[0].length > e.length - p) return true;
      p += h[0].length - 1;
    }
  }
  return false;
}
function it(i2) {
  if (!i2) return false;
  let e = i2.length - 1;
  for (; e >= 0 && i2[e].type === "space"; ) {
    if (i2[e].raw.includes(`
`)) return false;
    e--;
  }
  let n = i2[e];
  return !n || n.raw.endsWith(`
`) ? false : n.type === "paragraph" || n.type === "text" || n.type === "def" ? true : n.type === "list" ? it(n.items.at(-1)?.tokens) : n.type === "blockquote" ? it(n.tokens) : false;
}
var Mn = /* @__PURE__ */ new WeakMap();
function Bn(i2, e) {
  if (i2.ahead && (i2.ahead.left -= e) < 0) throw new Error();
}
function ds(i2, e, n, t) {
  let { state: r, inlineQueue: s, tokens: o } = i2, { links: a } = o;
  n.left -= e.length, n.depth++, i2.state = { ...r, top: false, lineColumn: t, ahead: n }, i2.inlineQueue = [], o.links = /* @__PURE__ */ Object.create(null);
  try {
    return it(i2.blockTokens(e, []));
  } catch {
    return true;
  } finally {
    i2.state = r, i2.inlineQueue = s, o.links = a, n.depth--;
  }
}
function Hn(i2, e) {
  return i2.includes("	") && i2.split(`
`).some((n) => e.tableDelimiterRow.test(n.trimStart().replace(e.nestedContainerMarkers, "")));
}
function rt(i2, e) {
  return e?.lineColumn?.(i2.length - i2.indexOf(`
`) - 1) === -1;
}
function st(i2, e) {
  if (!i2 || !e.other.tableDelimiter.test(i2[2])) return;
  let n = Ke(i2[1]), t = Ke(i2[2]);
  if (n.length === t.length) return [n, t];
}
var hs = /* @__PURE__ */ new Set(["code", "heading", "hr", "html", "table"]);
var z = class i {
  options;
  rules;
  lexer;
  constructor(e) {
    this.options = e || W;
  }
  space(e) {
    let n = this.rules.block.newline.exec(e);
    if (n && n[0].length > 0) return { type: "space", raw: n[0] };
  }
  code(e) {
    let n = this.lexer?.state.lastToken?.type;
    if (!this.options.pedantic && (n === "def" || this.options.gfm && (n === "paragraph" || n === "text"))) return;
    let t = this.rules.block.code.exec(e);
    if (t) {
      let r = this.options.pedantic ? t[0] : Ct(t[0]).replace(this.rules.other.codeTrailingBlankLine, ""), s = r.replace(this.rules.other.codeRemoveIndent, "");
      return { type: "code", raw: r, codeBlockStyle: "indented", text: s };
    }
  }
  fences(e) {
    let n = this.rules.block.fences.exec(e);
    if (n) {
      let t = n[0], r = us(t, n[3] || "", this.rules, this.lexer.state.top && !this.lexer.state.inBlockquote);
      n[3] !== void 0 && (r === "" || r.endsWith(`
`)) && (r += `
`);
      let s = n[2];
      if (s) {
        let o = 0, a = s.length;
        for (; o < a && (s[o] === " " || s[o] === "	"); ) o++;
        for (; a > o && (s[a - 1] === " " || s[a - 1] === "	"); ) a--;
        s = s.slice(o, a).replace(this.rules.inline.anyPunctuation, "$1");
      }
      return { type: "code", raw: t, lang: s, text: r };
    }
  }
  heading(e) {
    let n = this.rules.block.heading.exec(e);
    if (n) {
      let t;
      if (this.options.pedantic) t = n[2].trim(), this.rules.other.endingHash.test(t) && (t = Y(t, "#").trim());
      else {
        if (t = xe(n[2]), this.rules.other.endingHash.test(t)) {
          let r = Y(t, "#");
          (!r || this.rules.other.endingSpaceTabChar.test(r)) && (t = xe(r));
        }
        t = t.replace(this.rules.other.leadingSpaceTab, "");
      }
      return { type: "heading", raw: Y(n[0], `
`), depth: n[1].length, text: t, tokens: this.lexer.inline(t) };
    }
  }
  hr(e) {
    let n = this.rules.block.hr.exec(e);
    if (n) return { type: "hr", raw: Y(n[0], `
`) };
  }
  blockquote(e) {
    let n = this.rules.block.blockquote.exec(e);
    if (n) {
      let t = Y(n[0], `
`).split(`
`), r = t.length, s = [], o = [], { pedantic: a, gfm: l } = this.options, c = l && !a, { state: d } = this.lexer, { other: p } = this.rules, { top: f, lineColumn: b, inBlockquote: h, lastToken: P } = d, m = n[0].includes("	"), u = b && m ? /* @__PURE__ */ new Map() : void 0, k = 0, S = 0, y = 0, L, O = "";
      Bn(d, n[0].length), d.inBlockquote = true, d.lineColumn = u && ((g) => u.get(k - 1 - g) ?? 0);
      try {
        for (; S < r; ) {
          let g = L ? r : S;
          for (; g < r && !p.blockquoteStart.test(t[g]) && !(g > S && c && p.tableDelimiterRow.test(t[g])); ) g++;
          for (; g < r && p.blockquoteStart.test(t[g]); ) g++;
          let _ = t.slice(S, g);
          m && !L && f && !h && In(_);
          let T = y;
          for (let I = 0; I < _.length; I++) {
            let E = _[I];
            if (E[0] === ">" || p.blockquoteStart.test(E)) {
              let Z = E.indexOf(">") + 1;
              E = E.slice(Z);
              let ee = E[0] === " " || E[0] === "	";
              if (m) {
                let A = (b?.(e.length - T) ?? 0) + Z;
                E[0] === "	" && L?.type !== "blockquote" && (E = et(E, A, p)), u?.set(k, A + Number(ee));
              }
              ee && (E = E.slice(1));
            } else !L && I && p.listSetextUnderline.test(E) ? E = "    " + E.trimStart() : L?.type === "list" && c && p.tableDelimiterRow.test(E) && (E = E.trimStart());
            T += t[S + I].length + 1, k += E.length + 1, _[I] = E;
          }
          let R = _.join(`
`);
          if (L) {
            let I = L.raw + O, E = I + `
` + R;
            d.lastToken = o.at(-1), d.top = f;
            let Z = this[L.type](E);
            o.push(Z);
            let ee = Z.raw.slice(I.length).split(`
`).length - 1;
            if (L.type === "blockquote") {
              E.slice(Z.raw.length) === `
` && (ee = _.length);
              let A = s.pop();
              s.push(A.slice(0, Math.max(0, A.length - O.length - L.text.length)) + Z.text);
            }
            for (let A = 0; A < ee; A++) {
              let ie = t[S++];
              y += ie.length + 1, L.type === "list" && s.push(p.blockquoteStart.test(ie) ? _[A] : ie);
            }
            if (L = void 0, S === r || !p.blockquoteStart.test(t[S])) break;
            continue;
          }
          if (S = g, y = T, s.push(R), d.top = true, d.lastToken = P, this.lexer.blockTokens(R, o, true), g === r) break;
          let C = o.length - 1;
          if (O = "", !a) for (; o[C]?.type === "space"; ) O = o[C--].raw + O;
          let H = o[C]?.type;
          if (hs.has(H) || H === "list" && !a && !it(o[C].items.at(-1)?.tokens)) break;
          (H === "blockquote" || H === "list") && (L = o[C], o.length = C);
        }
      } finally {
        d.lineColumn = b, d.top = f, d.inBlockquote = h, d.lastToken = P;
      }
      return { type: "blockquote", raw: e.slice(0, y - 1), tokens: o, text: s.join(`
`) };
    }
  }
  list(e) {
    let { block: n, other: t } = this.rules, r = n.list.exec(e);
    if (r) {
      let { state: s, inlineQueue: o } = this.lexer, { pedantic: a, gfm: l } = this.options, c = l && !a, d = s.lastToken?.type;
      if (!a && (d === "text" || d === "def") && !t.listInterruptsParagraph.test(e)) return;
      let p = e, f = r[1].trim(), b = f.length > 1, h = { type: "list", raw: "", ordered: b, start: b ? +f.slice(0, -1) : "", loose: false, items: [] }, P = t.listItemRegex(b ? "\\d{1,9}\\" + f.slice(-1) : a ? "[*+-]" : "\\" + f), { lineColumn: m, top: u, ahead: k } = s, S = [], y = false, L = !this.options.pedantic && this.fences === i.prototype.fences && !this.options.extensions?.block?.length, O = [];
      for (; e && (r = P.exec(e)) && !n.hr.test(e); ) {
        let T = "", R, C = 0, H = false, I = m?.(e.length) ?? 0, E = e;
        e = e.slice(r[0].length);
        let Z = tt(r[2]), ee = r[1].length, A = a ? $e(Z, ee) : et(Z, I + ee, t), ie = t.blankLine.test(A), D = ie ? tt(e) : "", ze = ie ? 1 : A.search(t.nonSpaceChar);
        ze > 4 && (ze = 1);
        let U = a ? 2 : ee + ze;
        if (a ? T = A.replace(t.leadingSpaceTab, "") : ie || (A = A.slice(ze), s.top && !s.inBlockquote && A.includes("	") && (A = ps(A, U, this.rules)), T = A), ie && t.blankLine.test(D)) do
          e = e.slice(D.length + 1), D = tt(e);
        while (e && t.blankLine.test(D));
        else if (e) {
          let qe = t.nextBulletRegex(U), Re = t.hrRegex(U), jt = t.fencesBeginRegex(U), Nt = (a ? t.pedanticHeadingBeginRegex : t.headingBeginRegex)(U), vt = t.htmlBeginRegex(U), Un = t.blockquoteBeginRegex(U), fe = false, B = a ? -2 : -1, Oe = 0, X = 0, Wt = false, Gt = true, Fe = 0, je = "";
          for (; e; ) {
            let pt = tt(e);
            if (D = a ? pt.replace(t.listReplaceNesting, "  ") : pt, qe.test(D) || Un.test(D) || jt.test(D) || Nt.test(D) || vt.test(D) || Re.test(D)) break;
            let ge = a ? D : et(D, 0, t), Te = ge.search(t.nonSpaceChar);
            if (Te >= U || t.blankLine.test(D)) T += `
` + ge.slice(U), fe = false;
            else {
              if (ie) break;
              let te = c && t.tableDelimiterRow.test(D);
              if (!a && !fe) {
                let V = false, re = "";
                for (let v of T.slice(Fe).split(`
`)) {
                  if (je = _n(je, v, this.rules), B === -2) continue;
                  let F = v.search(t.nonSpaceChar), Le = (B === -1 || X < 0) && !Gt;
                  if (Gt = F < 0, Fe += v.length + 1, re && (F < 0 || F >= B)) {
                    re = _n(re, v.slice(B), this.rules);
                    continue;
                  }
                  if (re = "", te && F < 0 && B > 0 && !Oe) {
                    V = true;
                    continue;
                  }
                  if (V && F >= B + 4) continue;
                  if (V = false, F < 0) {
                    B = -1;
                    continue;
                  }
                  let Q = v.slice(F);
                  if (te && (X = -1), B >= 0) {
                    let se = X >= 0 ? X : B;
                    if (F >= se + 4 || nt(Q, t, te) || te && t.blockquoteListItemStart.test(Q) && !t.listInterruptsParagraph.test(Q) || F >= B && X === B && En(Q, t) || Wt && F >= se && Q[0] === ">" && En(Q.replace(t.blockquoteSetextReplace2, ""), t)) continue;
                  }
                  B = -1;
                  let K = te ? $e(v, I + U) : v, [ae, Zt] = K.includes("	") ? [K, F] : An(K, Re, this.rules), We = ae.search(t.nonSpaceChar);
                  if (We < 0) continue;
                  let _e = ae.slice(We);
                  if (We < 4 && nt(_e, t, te)) {
                    B = K.length - _e.length;
                    let se = K.indexOf(">");
                    te && se >= 0 && se < B && (B = se), Oe = ae === K ? B + 4 : 0, X = Zt, Wt = se === Zt && K.lastIndexOf(">", B) === se, (Le && Q[0] !== ">" && !t.listInterruptsParagraph.test(Q) || n.def.test(_e) || te && (K.includes("|") || K.includes(">"))) && (X = -1);
                  } else if (te && ae !== K && !t.blockquoteStart.test(K)) {
                    if (_e[0] === "<") {
                      let se = ae + T.slice(Fe - 1);
                      n.html.exec(se)?.[0] === se && (re = "?");
                    } else re = t.blockquoteFenceOpen.exec(ae)?.[1] ?? "";
                    B = K.length - ae.length, Oe = 0, V = true;
                  } else We < 4 && "`~<".includes(_e[0]) && (B = -2);
                }
                if (re || je && je !== "?") break;
                if (t.onlyMarkers.test(A) && (k ? k.depth < 2 : fs(this))) {
                  let v = xe(T), F = 2 * T.length + 100, Le = k ? 0 : Mn.get(o) ?? 2e4, Q = k ?? { left: F + Le - C, depth: 0 };
                  if (v.length <= Q.left) {
                    let K = ds(this.lexer, v, Q, R || te || c && Hn(v, t) ? (ae) => R?.has(v.length - ae) ? -1 : I + U : void 0);
                    if (k || (C = F - Math.max(Q.left - Le, 0), Q.left < Le && Mn.set(o, Math.max(Q.left, 0))), !K) {
                      H = !!te && v.includes("	");
                      break;
                    }
                  }
                }
                V && (B = -1);
              }
              let ke = A;
              if (!a && !T.includes(`
`) && !A.includes("	") && ([ke] = An(A, Re, this.rules), t.blankLine.test(ke))) break;
              let dt = !fe && ke.replace(t.tabCharGlobal, "    ").search(t.nonSpaceChar) >= 4;
              if (!fe) {
                if (dt && B < 0 || jt.test(ke) || Nt.test(ke) || vt.test(ke) || Re.test(ke)) break;
                if (!a) {
                  let V = A.replace(t.nestedContainerMarkers, "");
                  if (n.fences.test(V) || n.heading.test(V) || n.hr.test(V)) break;
                }
              }
              let Qn = !a && t.listSetextUnderline.test(D) && (dt || fe || !D.includes("	") && n.lheading.test(`${A}
${D}`)), Ne = ge.slice(Te), ve = Qn ? " ".repeat(dt ? Oe : B >= 0 && !Oe ? 0 : 4) + D.trimStart() : D;
              if (te) (R ??= /* @__PURE__ */ new Set()).add(T.length + 1), ve = D.trimStart();
              else if (B >= 0 && !Oe && X >= 0 && Te >= 4 && X + 4 <= Te + U) ve = !l && B > X && nt(Ne, t) ? Ne : " ".repeat(Math.max(X + 4, B > X ? Te : 0)) + Ne;
              else {
                let V = !a && !fe && ge.startsWith("    ") ? n.list.exec(A) : null;
                if (V?.[2]) {
                  let re = V[1].length, v = et(V[2], re, t), F = v.search(t.nonSpaceChar);
                  F > 0 && F <= 4 && !t.nestedBlockMarker.test(v.slice(F)) && Te >= re + F && t.listInterruptsParagraph.test(ge.slice(re + F)) && (ve = `    ${ge}`);
                }
                nt(Ne, t) || (X = -1);
              }
              T += `
` + ve, Fe = T.length + 1, fe = true;
            }
            ie = t.blankLine.test(D), e = e.slice(pt.length + 1), A = ge.slice(U);
          }
        }
        let Ft = E.slice(0, E.length - e.length);
        if (h.loose || (h.loose = y, y = t.doubleBlankLine.test(Ft)), R || H || c && Hn(T, t)) {
          let qe = h.items.length;
          S[qe] = (Re) => R?.has(h.items[qe].text.length - Re) ? -1 : I + U;
        }
        h.items.push({ type: "list_item", raw: Ft, task: !!l && t.listIsTask.test(T), loose: false, text: T, tokens: [] }), L && O.push(U);
      }
      let g = h.items.at(-1);
      if (g) g.raw = xe(g.raw), g.text = xe(g.text);
      else return;
      if (h.raw = xe(p.slice(0, p.length - e.length)), k && e) return h;
      let _ = [];
      for (let T = k ? h.items.length - 1 : 0; T < h.items.length; T++) {
        let R = h.items[T];
        s.top = false, _.push(o.length), s.lineColumn = S[T];
        try {
          Bn(s, R.text.length), R.tokens = this.lexer.blockTokens(R.text, []);
        } finally {
          s.lineColumn = m, s.top = u;
        }
        if (k) return h;
        if (L && R.raw.includes("	") && R.tokens.some((C) => C.type === "code") && cs(R.tokens, R.text, R.raw, O[T], t), !h.loose) {
          for (let C of R.tokens) if (C.type === "space" && t.anyLine.test(C.raw)) {
            h.loose = true;
            break;
          }
        }
      }
      for (let T = 0; T < h.items.length; T++) {
        let R = h.items[T], C = R.tokens[0];
        if (R.task && (C?.type === "text" || C?.type === "paragraph")) {
          R.text = R.text.replace(t.listReplaceTask, ""), C.raw = C.raw.replace(t.listReplaceTask, ""), C.text = C.text.replace(t.listReplaceTask, "");
          for (let I = _[T]; I < o.length; I++) if (o[I].tokens === C.tokens) {
            o[I].src = o[I].src.replace(t.listReplaceTask, "");
            break;
          }
          let H = t.listTaskCheckbox.exec(R.raw);
          if (H) {
            let I = { type: "checkbox", raw: H[0] + " ", checked: H[0][1] === "x" || H[0][1] === "X" };
            R.checked = I.checked, h.loose ? C.tokens ? (C.raw = I.raw + C.raw, C.text = I.raw + C.text, C.tokens.unshift(I)) : R.tokens.unshift({ type: "paragraph", raw: I.raw, text: I.raw, tokens: [I] }) : R.tokens.unshift(I);
          }
        } else R.task && (R.task = false);
        if (h.loose) {
          R.loose = true;
          for (let H of R.tokens) H.type === "text" && (H.type = "paragraph");
        }
      }
      return h;
    }
  }
  html(e) {
    let n = this.rules.block.html.exec(e);
    if (n) {
      let t = this.lexer.state.lastToken?.type;
      if (!this.options.pedantic && (t === "paragraph" || t === "text" || t === "def") && !this.rules.other.htmlBeginRegex(4).test(e)) return;
      let r = Ct(n[0]), s = r === n[0] ? r : r + `
`;
      return { type: "html", block: true, raw: r, pre: n[1] === "pre" || n[1] === "script" || n[1] === "style", text: s };
    }
  }
  def(e) {
    let n = this.rules.block.def.exec(e);
    if (n) {
      if (!this.rules.other.startAngleBracket.test(n[2]) && It(n[2], "()") !== -1) return;
      let t = Ie(n[1], this.options.pedantic), r = n[2] ? n[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", s = n[3] ? n[3].substring(1, n[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : n[3];
      return { type: "def", tag: t, raw: Y(n[0], `
`), href: r, title: s };
    }
  }
  table(e) {
    let { block: n, other: t } = this.rules, r;
    if (this.options.gfm && !this.options.pedantic) {
      let p = e.includes(`
`) && t.tableHeader.exec(e);
      if (!p) return;
      if (r = st(p, this.rules), !r || rt(e, this.lexer?.state)) {
        this.lexer && (this.lexer.state.rejectedTable = p[0]);
        return;
      }
    }
    let s = n.table.exec(e);
    if (!s || (r ??= st(s, this.rules), !r)) return;
    let [o, a] = r, l = s[3] && t.tableContent.test(s[3]) ? s[3].replace(t.tableRowBlankLine, "").split(`
`) : [], c = a.map((p) => t.tableAlignRight.test(p) ? "right" : t.tableAlignCenter.test(p) ? "center" : t.tableAlignLeft.test(p) ? "left" : null), d = (p, f) => p.map((b, h) => ({ text: b, tokens: this.lexer.inline(b), header: f, align: c[h] }));
    return { type: "table", raw: Y(s[0], `
`), header: d(o, true), align: c, rows: l.map((p) => d(Ke(p, o.length), false)) };
  }
  lheading(e) {
    let { block: n, other: t } = this.rules, s = (!this.options.pedantic && this.lexer?.state.lastToken?.type === "def" ? n.lheadingAfterDef : n.lheading).exec(e);
    if (s) {
      if (this.options.gfm && !this.options.pedantic && t.tableDelimiter.test(s[1])) for (let a = 0, l; (l = s[1].indexOf(`
`, a)) >= 0; a = l + 1) {
        let c = t.tableHeader.exec(s[1].slice(a));
        if (c && !rt(e.slice(a), this.lexer?.state)) {
          if (st(c, this.rules)) {
            this.lexer && (this.lexer.state.lheadingTableStop = e.length - a);
            return;
          }
          break;
        }
      }
      let o = s[1].trim();
      return !this.options.pedantic && o.includes(`
`) && (o = o.replace(t.setextContinuationIndent, `
`)), { type: "heading", raw: Y(s[0], `
`), depth: s[2].charAt(0) === "=" ? 1 : 2, text: o, tokens: this.lexer.inline(o) };
    }
  }
  paragraph(e) {
    let { block: n, other: t } = this.rules, r = this.lexer.state.rejectedTable, o = (r && e.startsWith(r) ? on(n.paragraph) : n.paragraph).exec(e);
    if (o) {
      let a = o[1].endsWith(`
`) ? o[1].slice(0, -1) : o[1], l = a.indexOf(`
`) === -1 && a.charCodeAt(0) > 32 ? a : a.replace(t.leadingSpaceTabGlobal, "");
      return { type: "paragraph", raw: o[0], text: l, tokens: this.lexer.inline(l) };
    }
  }
  text(e) {
    let { block: n, other: t } = this.rules, r = n.text.exec(e);
    if (r) {
      let s = this.lexer?.state, o = this.options.gfm && !this.options.pedantic, a = t.textIndentedContinuation.exec(e.slice(r[0].length))?.[0] ?? "", l = r[0] + a;
      if (a && o) {
        let d = l.lastIndexOf(`
`), p = e.slice(d + 1);
        st(t.tableHeader.exec(p), this.rules) && !rt(p, s) && (l = l.slice(0, d));
      }
      let c = l;
      return o && (a || rt(e, s) || s?.lastToken?.type === "text" && (s.inBlockquote || n.code.test(l))) ? c = l.replace(t.leadingSpaceTabGlobal, "") : a && (c = r[0] + a.replace(t.codeRemoveIndent, "")), { type: "text", raw: l, text: c, tokens: this.lexer.inline(c) };
    }
  }
  escape(e) {
    if (e.charCodeAt(0) !== 92) return;
    let n = this.rules.inline.escape.exec(e);
    if (n) return { type: "escape", raw: n[0], text: n[1] };
  }
  tag(e) {
    if (e.charCodeAt(0) !== 60) return;
    if (this.rules.inline.tag === at) {
      let t = At(this, e);
      if (t && !Ee(t, t.src.length - e.length)) return;
    }
    let n = this.rules.inline.tag.exec(e);
    if (n) return !this.lexer.state.inLink && this.rules.other.startATag.test(n[0]) ? this.lexer.state.inLink = true : this.lexer.state.inLink && this.rules.other.endATag.test(n[0]) && (this.lexer.state.inLink = false), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(n[0]) ? this.lexer.state.inRawBlock = true : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(n[0]) && (this.lexer.state.inRawBlock = false), { type: "html", raw: n[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: false, text: n[0] };
  }
  link(e) {
    if (this.lexer.state.linkParenPossible === false) return;
    let n = e.charCodeAt(0);
    if (n !== 91 && n !== 33) return;
    let t = this.rules.inline.link.exec(e);
    if (t) {
      let r = t[0].charAt(0) === "!" ? 2 : 1;
      if (!this.options.pedantic && $n(e, t[1], r, this.rules, this)) return;
      let s = t[2];
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(s)) {
        if (!this.rules.other.endAngleBracket.test(s)) return;
        let c = Y(s.slice(0, -1), "\\");
        if ((s.length - c.length) % 2 === 0) return;
      } else {
        let c = It(t[2], "()");
        if (c === -2) return;
        if (c > -1) {
          let p = (t[0].charAt(0) === "!" ? 5 : 4) + t[1].length + c;
          t[2] = t[2].substring(0, c), t[0] = t[0].substring(0, p).trim(), t[3] = "";
        }
      }
      let o = Y(t[0].slice(0, -1), "\\");
      if ((t[0].length - o.length) % 2 === 0) return;
      let a = t[2], l = "";
      if (this.options.pedantic) {
        let c = this.rules.other.pedanticHrefTitle.exec(a);
        c && (a = c[1], l = c[3]);
      } else l = t[3] ? t[3].slice(1, -1) : "";
      return this.options.pedantic && (a = a.trim()), this.rules.other.startAngleBracket.test(a) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(s.trim()) ? a = a.slice(1) : a = a.slice(1, -1)), Ln(t, { href: a && a.replace(this.rules.inline.anyPunctuation, "$1"), title: l && l.replace(this.rules.inline.anyPunctuation, "$1") }, t[0], this.lexer, this.rules);
    }
  }
  reflink(e, n) {
    let t = e.charCodeAt(0);
    if (t !== 91 && t !== 33) return;
    let r;
    if ((r = this.rules.inline.reflink.exec(e)) || (r = this.rules.inline.nolink.exec(e))) {
      let s = r[0].charAt(0) === "!" ? 2 : 1;
      if (!this.options.pedantic && $n(e, r[1], s, this.rules, this)) return;
      let o = n[Ie(r[2] || r[1], this.options.pedantic)];
      if (!o) {
        let a = r[0].charAt(0);
        return this.lexer.state.inRawBlock ? { type: "text", raw: a, text: a, escaped: true } : { type: "text", raw: a, text: a };
      }
      return Ln(r, o, r[0], this.lexer, this.rules);
    }
  }
  emStrong(e, n, t = "") {
    let r = e[0];
    if (r !== "*" && r !== "_") return;
    let s = n.length - e.length, o = Xe(this, n, r);
    if (o <= s) return;
    let a = this.rules.inline.emStrongLDelim.exec(e);
    if (!a || !a[1] && !a[2] && !a[3] && !a[4]) return;
    let l = t === r, c = s;
    for (; !this.options.pedantic && c > 0 && n[c - 1] === r; ) c--;
    let d = [...n.slice(Math.max(0, c - 2), c)].at(-1) ?? "", p = d === "*" || d === "_" || this.rules.inline.punctuation.test(d);
    c < s && (t = d);
    let f = c < s ? p : t === "*" || t === "_" || this.rules.inline.punctuation.test(t);
    if (a[4] && this.rules.other.unicodeAlphaNumeric.test(t)) return;
    let b = a[1] || a[3] || "";
    if (!b || !t || f) {
      let h = [...a[0]].length - 1, P, m, u = h, k = 0, S = 0, y = 0, L = 0, O = r === "*" ? "_" : "*", g = s - c + h, _ = !this.options.pedantic && !!d.trim() && (!!b || r === "*" && !p), T = r === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd, R = s + h;
      if (o < R) return;
      n = n.slice(-1 * e.length + h);
      let C = o - R;
      for (T.lastIndex = 0; (a = T.exec(n)) !== null && !(a.index > C); ) {
        if (P = a[1] || a[2] || a[3] || a[4] || a[5] || a[6], !P) continue;
        m = [...P].length;
        let H = m > u - h, I = m <= S && !!((y + m) % 3 || !(y % 3 || m % 3));
        if (I) {
          for (; L < a.index && n[L] !== O; ) L++;
          I = L >= a.index;
        }
        if (a[3] || a[4]) {
          u += m;
          continue;
        } else if ((a[5] || a[6] || _ && H) && g % 3 && !((g + m) % 3)) {
          if (l && (a[5] || a[6])) break;
          I ? (k -= m, S -= m) : (k += m, !this.options.pedantic && (a[5] || a[6]) && (S += m, y = m));
          continue;
        }
        if (I && u <= m) {
          if (m !== S || T.lastIndex > C) break;
          S = 0, k -= m, C = n.indexOf(r, T.lastIndex);
          continue;
        }
        if (u -= m, H && (S = 0), u > 0) continue;
        m = Math.min(m, m + u + k);
        let E = [...a[0]][0].length, Z = e.slice(0, h + a.index + E + m);
        if (Math.min(h, m) % 2) {
          let A = Z.slice(1, -1);
          return { type: "em", raw: Z, text: A, tokens: this.lexer.inlineTokens(A) };
        }
        let ee = Z.slice(2, -2);
        return { type: "strong", raw: Z, text: ee, tokens: this.lexer.inlineTokens(ee) };
      }
    }
  }
  codespan(e) {
    if (e.charCodeAt(0) !== 96) return;
    let n = this.rules.inline.code === Dn ? yn(this, e) : void 0, t = n ? Ye(e, 0) : 0;
    if (n?.unclosed?.has(t)) return;
    let r = this.rules.inline.code.exec(e);
    if (!r) {
      n && (n.unclosed ??= /* @__PURE__ */ new Set()).add(t);
      return;
    }
    let s = r[2].replace(this.rules.other.newLineCharGlobal, " "), o = this.rules.other.nonSpaceChar.test(s), a = this.rules.other.startingSpaceChar.test(s) && this.rules.other.endingSpaceChar.test(s);
    return o && a && (s = s.substring(1, s.length - 1)), { type: "codespan", raw: r[0], text: s };
  }
  br(e) {
    let n = e.charCodeAt(0);
    if (n !== 32 && n !== 92 && n !== 10) return;
    let t = this.rules.inline.br.exec(e);
    if (t) return { type: "br", raw: t[0] };
  }
  del(e, n, t = "") {
    if (e.charCodeAt(0) !== 126) return;
    let r = n.length - e.length, s = Ve(this, n);
    if (s <= r) return;
    let o = this.rules.inline.delLDelim.exec(e);
    if (!o) return;
    if (!(o[1] || "") || !t || t === "*" || t === "_" || r > 0 && n[r - 1] === "_" || this.rules.inline.punctuation.test(t)) {
      let l = [...o[0]].length - 1, c, d, p = l, f = this.rules.inline.delRDelim, b = r + l;
      if (s < b) return;
      n = n.slice(-1 * e.length + l);
      let h = s - b;
      for (f.lastIndex = 0; (o = f.exec(n)) !== null && !(o.index > h); ) {
        if (c = o[1] || o[2] || o[3] || o[4] || o[5] || o[6], !c || (d = [...c].length, d !== l)) continue;
        if (o[3] || o[4]) {
          p += d;
          continue;
        }
        if (p -= d, p > 0) continue;
        d = Math.min(d, d + p);
        let P = [...o[0]][0].length, m = e.slice(0, l + o.index + P + d), u = m.slice(l, -l);
        return { type: "del", raw: m, text: u, tokens: this.lexer.inlineTokens(u) };
      }
    }
  }
  autolink(e) {
    if (e.charCodeAt(0) !== 60) return;
    let n = this.rules.inline.autolink.exec(e);
    if (n) {
      let t, r;
      return n[2] === "@" ? (t = n[1], r = "mailto:" + t) : (t = n[1], r = t), { type: "link", raw: n[0], text: t, href: r, autolink: true, tokens: [{ type: "text", raw: t, text: t }] };
    }
  }
  url(e) {
    let n;
    if (n = this.rules.inline.url.exec(e)) {
      let t = n[2] === "@", r = t ? n[0] : n[0].slice(0, Tn(n[0])), s = !n[1] && r.includes("\\") ? r.replace(this.rules.inline.anyPunctuation, "$1") : r, o = s;
      return t ? o = "mailto:" + s : n[1] === "www." && (o = "http://" + s), { type: "link", raw: r, text: s, href: o, autolink: true, tokens: [{ type: "text", raw: s, text: s }] };
    }
  }
  inlineText(e) {
    return Bt(e, this.rules.inline.text, this.lexer.state.inRawBlock);
  }
};
var { prototype: J } = z;
var ot = { space: J.space, code: J.code, fences: J.fences, heading: J.heading, hr: J.hr, blockquote: J.blockquote, list: J.list, html: J.html, def: J.def, table: J.table, lheading: J.lheading, paragraph: J.paragraph, text: J.text };
var Me = {};
function fs(i2) {
  let { lexer: e } = i2, n = e.options?.extensions;
  if (e.tokenizer !== i2 || n?.block?.length || n?.startBlock?.length || e.blockTokens !== Me.blockTokens || e.inline !== Me.inline) return false;
  for (let t in ot) {
    let r = t;
    if (i2[r] !== ot[r]) return false;
  }
  return true;
}
function Bt(i2, e, n) {
  let t = e.exec(i2);
  if (t) return { type: "text", raw: t[0], text: n ? t[0] : On(t[0]), escaped: n };
}
var qn = 9;
var Fn = 10;
var Be = 32;
var jn = 33;
var gs = 35;
var He = 42;
var ks = 43;
var Nn = 45;
var ms = 48;
var xs = 57;
var lt = 60;
var bs = 62;
var Rs = 70;
var Os = 72;
var ut = 91;
var vn = 92;
var Ht = 95;
var Wn = 96;
var Ts = 102;
var ws = 104;
var Ps = 109;
var Ss = 119;
var ys = 120;
var ct = 126;
var Cs = { ...de.normal };
var Is = { ...de.gfm };
var Ls = { ...de.pedantic };
var _s = { ...G.normal };
var As = { ...G.gfm };
var Es = { ...G.breaks };
var $s = { ...G.pedantic };
var Ms = G.normal.blockSkip;
var M = { ...ot, emStrong: z.prototype.emStrong, del: z.prototype.del, escape: z.prototype.escape, tag: z.prototype.tag, link: z.prototype.link, reflink: z.prototype.reflink, codespan: z.prototype.codespan, br: z.prototype.br, autolink: z.prototype.autolink, url: z.prototype.url, inlineText: z.prototype.inlineText };
function Bs(i2) {
  if (!i2) return false;
  for (let e in i2) if (Object.hasOwn(i2, e)) return true;
  return false;
}
function Hs(i2) {
  let { backtickRunOrEscape: e } = w, n = /* @__PURE__ */ new Set(), t = "", r = 0, s;
  for (e.lastIndex = 0; s = e.exec(i2); ) {
    let o = s.index, a = s[0].length;
    if (s[1]) t += i2.slice(r, o) + "+".repeat(a), r = o + a;
    else if (!n.has(a)) {
      let l = Je(i2, o + a, a);
      l === -1 ? n.add(a) : (t += i2.slice(r, o + a) + i2.slice(o + a, l).replaceAll("`", "+"), r = l, e.lastIndex = l + a);
    }
  }
  return t + i2.slice(r);
}
var Dt = /* @__PURE__ */ new WeakSet();
function Gn(i2, e, n) {
  let t = n || W, r = t.tokenizer;
  if (e && i2.includes("\r") && (i2 = i2.replace(w.carriageReturn, `
`)), !r && !t.extensions && !t.hooks?.emStrongMask) {
    let c = new q(n);
    return e ? c.inlineTokens(i2) : c.lex(i2);
  }
  let s = r?.lexer, o = r?.options, a = r?.rules, l = new q(n);
  Dt.add(l);
  try {
    return e ? l.inlineTokens(i2) : l.lex(i2);
  } finally {
    Dt.delete(l), r && s && o && a && Dt.has(s) && (r.lexer = s, r.options = o, r.rules = a);
  }
}
var q = class {
  tokens;
  options;
  state;
  inlineQueue;
  tokenizer;
  #e;
  #t = false;
  constructor(e) {
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || W, this.options.tokenizer = this.options.tokenizer || new z(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: false, inRawBlock: false, linkEmitted: false, linkParenPossible: true, top: true, inBlockquote: false };
    let n = { other: w, block: de.normal, inline: G.normal };
    this.options.pedantic ? (n.block = de.pedantic, n.inline = G.pedantic) : this.options.gfm && (n.block = de.gfm, this.options.breaks ? n.inline = G.breaks : n.inline = G.gfm), this.tokenizer.rules = n;
  }
  #n(e, n) {
    let t = e === this.#e ? this.#t : e.raw.endsWith(`
`);
    e.raw += (t ? "" : `
`) + n, this.#e = e, this.#t = n.length > 0 ? n.endsWith(`
`) : true;
  }
  static get rules() {
    return { block: de, inline: G };
  }
  static lex(e, n) {
    return Gn(e, false, n);
  }
  static lexInline(e, n) {
    return Gn(e, true, n);
  }
  lex(e) {
    e.includes("\r") && (e = e.replace(w.carriageReturn, `
`)), this.blockTokens(e, this.tokens);
    for (let n = 0; n < this.inlineQueue.length; n++) {
      let t = this.inlineQueue[n];
      this.state.inRawBlock = false, this.state.inLink = false, this.inlineTokens(t.src, t.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(e, n = [], t = false) {
    let r = this.tokenizer;
    r.lexer = this;
    let s = this.state.lastToken, o = this.state.top, a = this.options.pedantic;
    a && (e = e.replace(w.tabCharGlobal, "    ").replace(w.spaceLine, ""));
    let l = false, c = 0, d = 1 / 0, p, f = this.options.gfm && !a, b = f && r.paragraph === M.paragraph, h = r.rules.block, P = a ? Ls : this.options.gfm ? Is : Cs, m = h.newline === P.newline && h.code === P.code && h.fences === P.fences && h.heading === P.heading && h.hr === P.hr && h.blockquote === P.blockquote && h.list === P.list && h.html === P.html && h.def === P.def && h.table === P.table && h.lheading === P.lheading && h.lheadingAfterDef === P.lheadingAfterDef && h.text === P.text && r.space === M.space && r.code === M.code && r.fences === M.fences && r.heading === M.heading && r.hr === M.hr && r.blockquote === M.blockquote && r.list === M.list && r.html === M.html && r.def === M.def && r.table === M.table && r.lheading === M.lheading;
    for (; e; ) {
      if (e.length < d) d = e.length;
      else {
        this.#r(e.charCodeAt(0));
        break;
      }
      this.state.lastToken = n.at(-1);
      let u;
      if (this.options.extensions?.block?.some((g) => (u = g.call({ lexer: this }, e, n)) ? (e = e.substring(u.raw.length), n.push(u), l = false, true) : false)) continue;
      let k = 0, S = 0, y = 0;
      if (m) if (S = e.charCodeAt(0), S === Be) {
        for (k = 1; k < 4 && e.charCodeAt(k) === Be; ) k++;
        y = k < 4 ? e.charCodeAt(k) : Be;
      } else y = S;
      if ((!m || S === Fn || S === Be || S === qn) && (u = r.space(e))) {
        e = e.substring(u.raw.length);
        let g = n.at(-1);
        u.raw.length === 1 && g !== void 0 ? (g.raw += u.raw, g === this.#e && (this.#t = u.raw === `
`)) : (n.push(u), l = false);
        continue;
      }
      if ((!m || k === 4 || y === qn) && (u = r.code(e))) {
        e = e.substring(u.raw.length);
        let g = n.at(-1);
        g?.type === "paragraph" || g?.type === "text" ? (this.#n(g, u.raw), g.text += `
` + Y(u.text, `
`).replace(w.leadingSpaceTabGlobal, ""), this.inlineQueue.at(-1).src = g.text, l && u.raw.includes(`
`) && w.lheadingContInterrupt.test(u.raw) && (l = false)) : (n.push(u), l = false);
        continue;
      }
      if ((!m || !a && k < 4 && (y === Wn || y === ct)) && (u = r.fences(e))) {
        e = e.substring(u.raw.length), n.push(u), l = false;
        continue;
      }
      if ((!m || k < 4 && y === gs) && (u = r.heading(e))) {
        e = e.substring(u.raw.length), n.push(u), l = false;
        continue;
      }
      if ((!m || k < 4 && (y === Nn || y === Ht || y === He)) && (u = r.hr(e))) {
        e = e.substring(u.raw.length), n.push(u), l = false;
        continue;
      }
      if ((!m || k < 4 && y === bs) && (u = r.blockquote(e))) {
        e = e.substring(u.raw.length), n.push(u), l = false;
        continue;
      }
      if ((!m || k < 4 && (y === He || y === ks || y === Nn || y >= ms && y <= xs)) && (u = r.list(e))) {
        e = e.substring(u.raw.length), n.push(u), l = false;
        continue;
      }
      if ((!m || (a ? k === 4 || y === lt : k < 4 && y === lt)) && (u = r.html(e))) {
        e = e.substring(u.raw.length), n.push(u), l = false;
        continue;
      }
      if ((!m || (a ? k === 4 || y === ut : k < 4 && y === ut)) && (u = r.def(e))) {
        e = e.substring(u.raw.length);
        let g = n.at(-1);
        g?.type === "paragraph" || g?.type === "text" ? (this.#n(g, u.raw), g.text += `
` + u.raw.replace(w.leadingSpaceTabGlobal, ""), this.inlineQueue.at(-1).src = g.text, l && u.raw.includes(`
`) && w.lheadingContInterrupt.test(u.raw) && (l = false)) : (this.tokens.links[u.tag] || (this.tokens.links[u.tag] = { href: u.href, title: u.title }), n.push(u), l = false);
        continue;
      }
      let L;
      if ((!m || f && (L = e.indexOf(`
`) !== -1)) && (u = r.table(e))) {
        e = e.substring(u.raw.length), n.push(u), l = false;
        continue;
      }
      if (l && e.length < c && (l = false, c = 0), !l && (!m || (L ?? e.indexOf(`
`) !== -1))) {
        if (u = r.lheading(e)) {
          e = e.substring(u.raw.length), n.push(u), c = 0;
          continue;
        }
        this.state.lheadingTableStop ? (c = this.state.lheadingTableStop, this.state.lheadingTableStop = void 0) : c = 0;
      }
      let O = e;
      if (this.options.extensions?.startBlock) {
        let g = 1 / 0, _ = e.slice(1), T;
        this.options.extensions.startBlock.forEach((R) => {
          T = R.call({ lexer: this }, _), typeof T == "number" && T >= 0 && (g = Math.min(g, T));
        }), g < 1 / 0 && g >= 0 && (O = e.substring(0, g + 1));
      }
      if (this.state.top && (u = r.paragraph(O))) {
        let g = n.at(-1);
        (t || g === p && b) && g?.type === "paragraph" ? (this.#n(g, u.raw), g.text += `
` + u.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = g.text, p = g) : (n.push(u), p = u), t = O.length !== e.length, e = e.substring(u.raw.length), l = false;
        continue;
      }
      if (u = r.text(e)) {
        e = e.substring(u.raw.length), e.indexOf(`
`, 1) !== -1 && !a && m && r.text === M.text && (l ? w.lheadingLineInterrupt.test(u.raw) && (l = false) : !w.lheadingStartBlocker.test(u.raw) && !w.lheadingLineInterrupt.test(u.raw) && (l = true));
        let g = n.at(-1);
        g?.type === "text" ? (this.#n(g, u.raw), g.text += `
` + u.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = g.text) : n.push(u);
        continue;
      }
      if (e) {
        this.#r(e.charCodeAt(0));
        break;
      }
    }
    return this.state.top = o, this.state.rejectedTable = void 0, this.state.lastToken = s, n;
  }
  inline(e, n = []) {
    return this.inlineQueue.push({ src: e, tokens: n }), n;
  }
  #i(e) {
    if (!e.includes("[")) return false;
    let n = this.tokenizer.rules.inline.link;
    for (let t of e.matchAll(this.tokenizer.rules.inline.blockSkip)) if (n.test(t[0]) && e.charAt(t.index - 1) !== "!") return true;
    for (let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
      let r = t[0], s = r.lastIndexOf("[");
      if (!(r.charAt(0) === "!" || !Object.hasOwn(this.tokens.links, Ie(r.slice(s + 1, -1), this.options.pedantic))) && !(s > 1 && this.#i(r.slice(1, s - 1)))) return true;
    }
    return false;
  }
  inlineTokens(e, n = []) {
    this.tokenizer.lexer = this;
    let t = this.state.linkParenPossible;
    this.state.linkParenPossible = e.includes(")");
    try {
      return this.#a(e, n);
    } finally {
      this.state.linkParenPossible = t;
    }
  }
  #a(e, n) {
    let t = e.includes("*") || e.includes("_") || e.includes("~"), r = e.indexOf("<"), s = r !== -1 && e.indexOf("<", r + 1) !== -1 ? { src: e, currentSrc: e } : void 0, o = e.includes("\\`") ? { currentSrc: e } : void 0, a = this.tokenizer, l = a.emStrong === M.emStrong && a.del === M.del, c = l && a.escape === M.escape && a.tag === M.tag && a.link === M.link && a.reflink === M.reflink && a.codespan === M.codespan && a.br === M.br && a.autolink === M.autolink, d = a.rules.inline, p = this.options.pedantic ? $s : this.options.gfm ? this.options.breaks ? Es : As : _s, f = c && d.escape === p.escape && d.tag === p.tag && d.link === p.link && d.reflink === p.reflink && d.nolink === p.nolink && d.emStrongLDelim === p.emStrongLDelim && d.code === p.code && d.br === p.br && d.delLDelim === p.delLDelim && d.autolink === p.autolink, b = t || this.options.hooks?.emStrongMask || !l || d.emStrongLDelim !== p.emStrongLDelim || d.delLDelim !== p.delLDelim ? this.#u(e, o !== void 0, s) : e;
    if (!t && !s && !o) return this.#o(e, b, n, false, f);
    let h = t && f && !this.options.extensions?.inline?.length && a.url === M.url && a.inlineText === M.inlineText;
    wn(a, t ? b : void 0, s, o);
    try {
      return this.#o(e, b, n, h, f, s, o);
    } finally {
      Pn(a);
    }
  }
  #s(e, n) {
    let t = e.at(-1);
    t?.type === "text" && !!t.escaped === this.state.inRawBlock ? (t.raw += n, t.text += n) : e.push({ type: "text", raw: n, text: n, escaped: this.state.inRawBlock });
  }
  #o(e, n, t, r, s, o, a) {
    let l = this.tokenizer, c = l.url === M.url && l.inlineText === M.inlineText && mn(l.rules.inline), d = e.length, p = c && e.includes("@") ? e.matchAll(c.bare) : void 0, f = p?.next().value, b = false, h = "", P = 1 / 0, m = -1;
    for (; e; ) {
      if (o && (o.currentSrc = e), a && (a.currentSrc = e), e.length < P) P = e.length;
      else {
        this.#r(e.charCodeAt(0));
        break;
      }
      b || (h = ""), b = false;
      let u;
      if (this.options.extensions?.inline?.some((O) => (u = O.call({ lexer: this }, e, t)) ? (e = e.substring(u.raw.length), t.push(u), true) : false)) continue;
      let k = e.charCodeAt(0);
      if ((!s || k === vn) && (u = l.escape(e))) {
        e = e.substring(u.raw.length), t.push(u);
        continue;
      }
      if ((!s || k === lt) && (u = l.tag(e))) {
        e = e.substring(u.raw.length), t.push(u);
        continue;
      }
      if ((!s || k === ut || k === jn) && (u = l.link(e))) {
        e = e.substring(u.raw.length), t.push(u);
        continue;
      }
      if ((!s || k === ut || k === jn) && (u = l.reflink(e, this.tokens.links))) {
        e = e.substring(u.raw.length);
        let O = t.at(-1);
        u.type === "text" && O?.type === "text" && !!O.escaped == !!u.escaped ? (O.raw += u.raw, O.text += u.text) : t.push(u);
        continue;
      }
      if (r && (k === He || k === Ht)) {
        let O = k === He ? "*" : "_", g = n.length - e.length, _ = Xe(l, n, O);
        if (_ <= g || g >= m) {
          let T = false;
          if (O === "_" && p && !this.state.inLink) {
            for (; f && f.index + f[0].length <= g; ) f = p.next().value;
            T = !!f && f.index + f[1].length <= g;
          }
          if (!T) {
            let R = 1;
            for (; R < e.length && e.charCodeAt(R) === k; ) R++;
            if (_ <= g) {
              this.#s(t, e.substring(0, R)), e = e.substring(R), h = O, b = true;
              continue;
            }
            if (m = g + R, R > 2) {
              let C = Sn(l, n, O, g + R), H = R - C;
              if (H > 0) {
                this.#s(t, e.slice(0, H)), e = e.slice(H), O !== "_" && (h = O), b = true;
                continue;
              }
            }
          }
        }
      } else if (r && k === ct) {
        let O = n.length - e.length;
        if (Ve(l, n) <= O) {
          let _ = 1;
          for (; _ < e.length && e.charCodeAt(_) === ct; ) _++;
          this.#s(t, e.substring(0, _)), e = e.substring(_), h = "~", b = true;
          continue;
        }
      }
      if ((!s || k === He || k === Ht) && (u = l.emStrong(e, n, h))) {
        e = e.substring(u.raw.length), t.push(u);
        continue;
      }
      if ((!s || k === Wn) && (u = l.codespan(e))) {
        e = e.substring(u.raw.length), t.push(u);
        continue;
      }
      if ((!s || k === Be || k === vn || k === Fn) && (u = l.br(e))) {
        e = e.substring(u.raw.length), t.push(u);
        continue;
      }
      if ((!s || k === ct) && (u = l.del(e, n, h))) {
        e = e.substring(u.raw.length), t.push(u);
        continue;
      }
      if ((!s || k === lt) && (u = l.autolink(e))) {
        e = e.substring(u.raw.length), t.push(u);
        continue;
      }
      let S = 1 / 0, y = 1 / 0;
      if (p && !this.state.inLink) {
        let O = d - e.length;
        for (; f && f.index + f[0].length <= O; ) f = p.next().value;
        f && (S = f.index + f[1].length - O, y = f.index + f[0].length - O);
      }
      if (!this.state.inLink && (!c || S <= 0 || (k === ws || k === Os || k === Ts || k === Rs || k === Ss || k === Ps || k === ys) && c.urlStart.test(e)) && (u = l.url(e))) {
        e = e.substring(u.raw.length), t.push(u);
        continue;
      }
      let L = e;
      if (this.options.extensions?.startInline) {
        let O = 1 / 0, g = e.slice(1), _;
        this.options.extensions.startInline.forEach((T) => {
          _ = T.call({ lexer: this }, g), typeof _ == "number" && _ >= 0 && (O = Math.min(O, _));
        }), O < 1 / 0 && O >= 0 && (L = e.substring(0, O + 1));
      }
      if (S > 0 && y < L.length && (L = L.slice(0, S)), u = c ? Bt(L, c.text, this.state.inRawBlock) : l.inlineText(L), u) {
        if (e = e.substring(u.raw.length), u.raw.slice(-1) !== "_") {
          let g = u.raw, _ = g.charCodeAt(g.length - 1);
          h = _ >= 56320 && _ <= 57343 && g.length >= 2 && g.charCodeAt(g.length - 2) >= 55296 && g.charCodeAt(g.length - 2) <= 56319 ? g.slice(-2) : g.slice(-1);
        }
        b = true;
        let O = t.at(-1);
        O?.type === "text" && !!O.escaped == !!u.escaped ? (O.raw += u.raw, O.text += u.text) : t.push(u);
        continue;
      }
      if (e) {
        this.#r(e.charCodeAt(0));
        break;
      }
    }
    return t;
  }
  #l(e, n, t) {
    let { blockSkip: r, tag: s, autolink: o } = this.tokenizer.rules.inline, a = s === at, l = o === $t, c = t && e !== n, d = "", p = 0, f;
    for (r.lastIndex = 0; f = r.exec(e); ) {
      let b = f.index + (f[2] ? f[2].length : 0), h = f.index + f[0].length, P = f.groups?.b;
      if (P && n[h - P.length - 1] === "`") {
        r.lastIndex = b + P.length;
        continue;
      }
      if (e.charAt(b) === "<") {
        let m = !a || !t || Ee(t, b), u = !l || !t || f[0] !== "<" || c && (t.lastGt ??= n.lastIndexOf(">")) > b;
        if (!m && !u) {
          r.lastIndex = b + 1;
          continue;
        }
        let k = n.slice(b), S = m && s.exec(k) || u && o.exec(k);
        if (!S) {
          r.lastIndex = b + 1;
          continue;
        }
        h = b + S[0].length, r.lastIndex = h;
      }
      d += e.slice(p, b) + "[" + "a".repeat(h - b - 2) + "]", p = h;
    }
    return d + e.slice(p);
  }
  #u(e, n, t) {
    let r = e;
    if (Bs(this.tokens.links) && e.includes("[")) {
      let a = this.tokenizer.rules.inline.reflinkSearch, l = (c) => {
        let d = "", p = 0, f, b = a.lastIndex;
        for (a.lastIndex = 0; f = a.exec(c); ) {
          let h = f[0], P = f.index + (h.charAt(0) === "!" ? 1 : 0), m = 0;
          for (; c[P - m - 1] === "\\"; ) m++;
          if (m % 2 === 1) {
            a.lastIndex = P + 1;
            continue;
          }
          let u = h.lastIndexOf("[");
          if (!Object.hasOwn(this.tokens.links, Ie(h.slice(u + 1, -1), this.options.pedantic))) continue;
          let k = "[" + "a".repeat(h.length - 2) + "]";
          if (u > 1 && h.charAt(0) !== "!") {
            let S = h.slice(1, u - 1), y = a.lastIndex;
            a.lastIndex = 0;
            let L = this.#i(S);
            a.lastIndex = y, L && (k = "[" + l(S) + "][" + "a".repeat(h.length - u - 2) + "]", a.lastIndex = y);
          }
          d += c.slice(p, f.index) + k, p = f.index + h.length;
        }
        return a.lastIndex = b, d + c.slice(p);
      };
      r = l(r);
    }
    let s = this.tokenizer.rules.inline, { anyPunctuationOutsideCode: o } = s;
    return n && o === Mt ? r = Hs(r) : (o !== Mt || r.includes("\\") || r.includes("`")) && (r = r.replace(o, (a, l, c) => c ? "+".repeat(a.length) : l ? l + a.slice(l.length, -l.length).replaceAll("`", "+") + l : a)), (s.blockSkip !== Ms || r.includes("[") || r.includes("`") || r.includes("<")) && (r = this.#l(r, e, t)), r = this.options.hooks?.emStrongMask?.call({ lexer: this }, r) ?? r, r;
  }
  #r(e) {
    let n = "Infinite loop on byte: " + e;
    if (this.options.silent) console.error(n);
    else throw new Error(n);
  }
};
Me.blockTokens = q.prototype.blockTokens;
Me.inline = q.prototype.inline;
function zt(i2, e = false) {
  let n;
  for (let t = 0; t < i2.length; t++) {
    let r = i2[t], s = r;
    if (r.type === "codespan" || r.type === "escape" || e && r.type === "text") {
      let o = N(r.text, true);
      o !== r.text && (s = { ...r, text: o });
    } else if (r.type === "link" && r.autolink) {
      let o = N(r.text, true), a = r.tokens, l = a && (a.length === 1 && a[0].type === "text" && a[0].text === r.text ? o !== r.text ? [{ ...a[0], text: o }] : a : zt(a, true));
      (o !== r.text || l !== a) && (s = l !== a ? { ...r, text: o, tokens: l } : { ...r, text: o });
    } else if ("tokens" in r && r.tokens) {
      let o = zt(r.tokens, e);
      o !== r.tokens && (s = { ...r, tokens: o });
    }
    s !== r ? (n || (n = i2.slice(0, t)), n.push(s)) : n && n.push(r);
  }
  return n || i2;
}
var oe = class {
  options;
  parser;
  constructor(e) {
    this.options = e || W;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: n, escaped: t }) {
    let r = (n || "").trim().match(w.notSpaceStart)?.[0], s = e ? e.replace(w.endingNewline, "") + `
` : "";
    return r ? '<pre><code class="language-' + N(r) + '">' + (t ? s : N(s, true)) + `</code></pre>
` : "<pre><code>" + (t ? s : N(s, true)) + `</code></pre>
`;
  }
  blockquote({ tokens: e }) {
    return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
  }
  html({ text: e }) {
    return e;
  }
  def(e) {
    return "";
  }
  heading({ tokens: e, depth: n }) {
    return `<h${n}>${this.parser.parseInline(e)}</h${n}>
`;
  }
  hr(e) {
    return `<hr>
`;
  }
  list(e) {
    let n = e.ordered, t = e.start, r = "";
    for (let a = 0; a < e.items.length; a++) {
      let l = e.items[a];
      r += this.listitem(l);
    }
    let s = n ? "ol" : "ul", o = n && t !== 1 ? ' start="' + t + '"' : "";
    return "<" + s + o + `>
` + r + "</" + s + `>
`;
  }
  listitem(e) {
    return `<li>${this.parser.parse(e.tokens)}</li>
`;
  }
  checkbox({ checked: e }) {
    return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
  }
  paragraph({ tokens: e }) {
    return `<p>${this.parser.parseInline(e)}</p>
`;
  }
  table(e) {
    let n = "", t = "";
    for (let s = 0; s < e.header.length; s++) t += this.tablecell(e.header[s]);
    n += this.tablerow({ text: t });
    let r = "";
    for (let s = 0; s < e.rows.length; s++) {
      let o = e.rows[s];
      t = "";
      for (let a = 0; a < o.length; a++) t += this.tablecell(o[a]);
      r += this.tablerow({ text: t });
    }
    return r && (r = `<tbody>${r}</tbody>`), `<table>
<thead>
` + n + `</thead>
` + r + `</table>
`;
  }
  tablerow({ text: e }) {
    return `<tr>
${e}</tr>
`;
  }
  tablecell(e) {
    let n = this.parser.parseInline(e.tokens), t = e.header ? "th" : "td";
    return (e.align ? `<${t} align="${e.align}">` : `<${t}>`) + n + `</${t}>
`;
  }
  strong({ tokens: e }) {
    return `<strong>${this.parser.parseInline(e)}</strong>`;
  }
  em({ tokens: e }) {
    return `<em>${this.parser.parseInline(e)}</em>`;
  }
  codespan({ text: e }) {
    return `<code>${N(e, true)}</code>`;
  }
  br(e) {
    return "<br>";
  }
  del({ tokens: e }) {
    return `<del>${this.parser.parseInline(e)}</del>`;
  }
  link({ href: e, title: n, text: t, tokens: r, autolink: s }) {
    let o = s ? N(t, true) : this.parser.parseInline(r), a = yt(e);
    if (a === null) return o;
    e = N(a, s);
    let l = '<a href="' + e + '"';
    return n && (l += ' title="' + N(n) + '"'), l += ">" + o + "</a>", l;
  }
  image({ href: e, title: n, text: t, tokens: r }) {
    r && (t = this.parser.parseInline(zt(r), this.parser.textRenderer));
    let s = yt(e);
    if (s === null) return N(t);
    e = s;
    let o = `<img src="${N(e)}" alt="${N(t)}"`;
    return n && (o += ` title="${N(n)}"`), o += ">", o;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : N(e.text);
  }
};
var ce = class {
  parser;
  strong({ text: e, tokens: n }) {
    return n ? this.parser.parseInline(n, this) : e;
  }
  em({ text: e, tokens: n }) {
    return n ? this.parser.parseInline(n, this) : e;
  }
  codespan({ text: e }) {
    return e;
  }
  del({ text: e, tokens: n }) {
    return n ? this.parser.parseInline(n, this) : e;
  }
  html({ text: e }) {
    return e;
  }
  text({ text: e }) {
    return e;
  }
  link({ text: e, tokens: n }) {
    return n ? this.parser.parseInline(n, this) : e;
  }
  image({ text: e, tokens: n }) {
    return n ? this.parser.parseInline(n, this) : e;
  }
  br() {
    return `
`;
  }
  checkbox({ raw: e }) {
    return e;
  }
};
var qt = /* @__PURE__ */ new WeakSet();
function Zn(i2, e, n) {
  let t = (n || W).renderer, r = t?.parser, s = t?.options, o = new j(n);
  if (!t) return e ? o.parseInline(i2) : o.parse(i2);
  qt.add(o);
  try {
    return e ? o.parseInline(i2) : o.parse(i2);
  } finally {
    qt.delete(o), r && s && qt.has(r) && (t.parser = r, t.options = s);
  }
}
var j = class {
  options;
  renderer;
  textRenderer;
  constructor(e) {
    this.options = e || W, this.options.renderer = this.options.renderer || new oe(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new ce(), this.textRenderer.parser = this;
  }
  static parse(e, n) {
    return Zn(e, false, n);
  }
  static parseInline(e, n) {
    return Zn(e, true, n);
  }
  parse(e) {
    this.renderer.parser = this;
    let n = this.options.extensions?.renderers, t = "";
    for (let r = 0; r < e.length; r++) {
      let s = e[r];
      if (n && Object.hasOwn(n, s.type) && n[s.type]) {
        let a = s, l = n[a.type].call({ parser: this }, a);
        if (l !== false || !["space", "hr", "heading", "code", "table", "blockquote", "list", "checkbox", "html", "def", "paragraph", "text"].includes(a.type)) {
          t += l === false ? "" : l ?? "";
          continue;
        }
      }
      let o = s;
      switch (o.type) {
        case "space": {
          t += this.renderer.space(o);
          break;
        }
        case "hr": {
          t += this.renderer.hr(o);
          break;
        }
        case "heading": {
          t += this.renderer.heading(o);
          break;
        }
        case "code": {
          t += this.renderer.code(o);
          break;
        }
        case "table": {
          t += this.renderer.table(o);
          break;
        }
        case "blockquote": {
          t += this.renderer.blockquote(o);
          break;
        }
        case "list": {
          t += this.renderer.list(o);
          break;
        }
        case "checkbox": {
          t += this.renderer.checkbox(o);
          break;
        }
        case "html": {
          t += this.renderer.html(o);
          break;
        }
        case "def": {
          t += this.renderer.def(o);
          break;
        }
        case "paragraph": {
          t += this.renderer.paragraph(o);
          break;
        }
        case "text": {
          t += this.renderer.text(o);
          break;
        }
        default: {
          let a = 'Token with "' + o.type + '" type was not found.';
          if (this.options.silent) return console.error(a), "";
          throw new Error(a);
        }
      }
    }
    return t;
  }
  parseInline(e, n = this.renderer) {
    n.parser = this;
    let t = this.options.extensions?.renderers, r = "";
    for (let s = 0; s < e.length; s++) {
      let o = e[s];
      if (t && Object.hasOwn(t, o.type) && t[o.type]) {
        let l = t[o.type].call({ parser: this }, o);
        if (l !== false || !["escape", "html", "link", "image", "checkbox", "strong", "em", "codespan", "br", "del", "text"].includes(o.type)) {
          r += l === false ? "" : l ?? "";
          continue;
        }
      }
      let a = o;
      switch (a.type) {
        case "escape": {
          r += n.text(a);
          break;
        }
        case "html": {
          r += n.html(a);
          break;
        }
        case "link": {
          r += n.link(a);
          break;
        }
        case "image": {
          r += n.image(a);
          break;
        }
        case "checkbox": {
          r += n.checkbox(a);
          break;
        }
        case "strong": {
          r += n.strong(a);
          break;
        }
        case "em": {
          r += n.em(a);
          break;
        }
        case "codespan": {
          r += n.codespan(a);
          break;
        }
        case "br": {
          r += n.br(a);
          break;
        }
        case "del": {
          r += n.del(a);
          break;
        }
        case "text": {
          r += n.text(a);
          break;
        }
        default: {
          let l = 'Token with "' + a.type + '" type was not found.';
          if (this.options.silent) return console.error(l), "";
          throw new Error(l);
        }
      }
    }
    return r;
  }
};
var ne = class {
  options;
  block;
  constructor(e) {
    this.options = e || W;
  }
  static passThroughHooks = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"]);
  static passThroughHooksRespectAsync = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"]);
  preprocess(e) {
    return e;
  }
  postprocess(e) {
    return e;
  }
  processAllTokens(e) {
    return e;
  }
  emStrongMask(e) {
    return e;
  }
  provideLexer(e = this.block) {
    return e ? q.lex : q.lexInline;
  }
  provideParser(e = this.block) {
    return e ? j.parse : j.parseInline;
  }
};
var Ds = /* @__PURE__ */ new Set(["options", "parser"]);
var zs = /* @__PURE__ */ new Set(["options", "rules", "lexer"]);
var qs = /* @__PURE__ */ new Set(["options", "block"]);
function he(i2, e) {
  if (Array.isArray(e)) for (let n = 0; n < e.length; n++) i2.push(e[n]);
  else i2.push(e);
}
var De = class {
  #e = 0;
  defaults = we();
  options = this.setOptions;
  parse = this.#t(true);
  parseInline = this.#t(false);
  Parser = j;
  Renderer = oe;
  TextRenderer = ce;
  Lexer = q;
  Tokenizer = z;
  Hooks = ne;
  constructor(...e) {
    this.use(...e);
  }
  walkTokens(e, n) {
    return this.walkTokensWithExtensions(e, n, this.defaults.extensions);
  }
  walkTokensWithExtensions(e, n, t) {
    let r = [];
    for (let s of e) switch (he(r, n.call(this, s)), s.type) {
      case "table": {
        let o = s;
        for (let a of o.header) he(r, this.walkTokensWithExtensions(a.tokens, n, t));
        for (let a of o.rows) for (let l of a) he(r, this.walkTokensWithExtensions(l.tokens, n, t));
        break;
      }
      case "list": {
        let o = s;
        he(r, this.walkTokensWithExtensions(o.items, n, t));
        break;
      }
      default: {
        let o = s, a = t?.childTokens && Object.hasOwn(t.childTokens, o.type) ? t.childTokens[o.type] : void 0;
        a ? a.forEach((l) => {
          if (o[l]) {
            let c = o[l].flat(1 / 0);
            he(r, this.walkTokensWithExtensions(c, n, t));
          }
        }) : o.tokens && he(r, this.walkTokensWithExtensions(o.tokens, n, t));
      }
    }
    return r;
  }
  use(...e) {
    return e.forEach((n) => {
      let t = { ...n };
      if (t.async = this.defaults.async || t.async || false, n.extensions) {
        let r = this.defaults.extensions || { renderers: /* @__PURE__ */ Object.create(null), childTokens: /* @__PURE__ */ Object.create(null) };
        n.extensions.forEach((s) => {
          if (!s.name) throw new Error("extension name required");
          if ("renderer" in s && s.renderer) {
            let o = s.renderer, a = r.renderers[s.name];
            a ? r.renderers[s.name] = function(...l) {
              let c = o.apply(this, l);
              return c === false && (c = a.apply(this, l)), c;
            } : r.renderers[s.name] = o;
          }
          if ("tokenizer" in s && s.tokenizer) {
            if (!s.level || s.level !== "block" && s.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
            let o = r[s.level];
            o ? o.unshift(s.tokenizer) : r[s.level] = [s.tokenizer], s.start && (s.level === "block" ? r.startBlock ? r.startBlock.push(s.start) : r.startBlock = [s.start] : s.level === "inline" && (r.startInline ? r.startInline.push(s.start) : r.startInline = [s.start]));
          }
          "childTokens" in s && s.childTokens && (r.childTokens[s.name] = s.childTokens);
        }), t.extensions = r;
      } else "extensions" in t && delete t.extensions;
      if (n.renderer) {
        let r = this.defaults.renderer || new oe(this.defaults);
        for (let s in n.renderer) {
          if (!(s in r) || s in Object.prototype) throw new Error(`renderer '${s}' does not exist`);
          if (Ds.has(s)) continue;
          let o = s, a = n.renderer[o];
          if (a === void 0) continue;
          let l = r[o];
          r[o] = (...c) => {
            let d = a.apply(r, c);
            return d === false && (d = l.apply(r, c)), d === false ? "" : d ?? "";
          };
        }
        t.renderer = r;
      } else "renderer" in t && delete t.renderer;
      if (n.tokenizer) {
        let r = this.defaults.tokenizer || new z(this.defaults);
        for (let s in n.tokenizer) {
          if (!(s in r) || s in Object.prototype) throw new Error(`tokenizer '${s}' does not exist`);
          if (zs.has(s)) continue;
          let o = s, a = n.tokenizer[o];
          if (a === void 0) continue;
          let l = r[o];
          r[o] = (...c) => {
            let d = a.apply(r, c);
            return d === false && (d = l.apply(r, c)), d;
          };
        }
        t.tokenizer = r;
      } else "tokenizer" in t && delete t.tokenizer;
      if (n.hooks) {
        let r = this.defaults.hooks || new ne();
        for (let s in n.hooks) {
          if (!(s in r) || s in Object.prototype) throw new Error(`hook '${s}' does not exist`);
          if (qs.has(s)) continue;
          let o = s, a = n.hooks[o];
          if (a === void 0) continue;
          let l = r[o];
          if (ne.passThroughHooks.has(s)) {
            let c = ne.passThroughHooksRespectAsync.has(s);
            r[o] = function(d) {
              let p = (this && typeof this == "object" ? "options" in this && this.options ? this : "lexer" in this ? this.lexer?.options?.hooks : void 0 : void 0) ?? r;
              if (c && p.options.async) return (async () => {
                let b = await a.call(p, d);
                return l.call(p, b);
              })();
              let f = a.call(p, d);
              return l.call(p, f);
            };
          } else r[o] = function(...c) {
            let d = this && typeof this == "object" && this.options ? this : r;
            if (d.options.async) return (async () => {
              let f = await a.apply(d, c);
              return f === false && (f = await l.apply(d, c)), f;
            })();
            let p = a.apply(d, c);
            return p === false && (p = l.apply(d, c)), p;
          };
        }
        t.hooks = r;
      } else "hooks" in t && delete t.hooks;
      if (n.walkTokens) {
        let r = this.defaults.walkTokens, s = n.walkTokens;
        t.walkTokens = function(o) {
          let a = [];
          return he(a, s.call(this, o)), r && he(a, r.call(this, o)), a;
        };
      } else "walkTokens" in t && delete t.walkTokens;
      this.defaults = { ...this.defaults, ...t };
    }), this;
  }
  setOptions(e) {
    return this.defaults = { ...this.defaults, ...e }, this;
  }
  lexer(e, n) {
    return q.lex(e, n ?? this.defaults);
  }
  parser(e, n) {
    return j.parse(e, n ?? this.defaults);
  }
  #t(e) {
    return (t, r) => {
      let s = { ...r }, o = { ...this.defaults, ...s }, a = this.#n(!!o.silent, !!o.async);
      if (this.defaults.async === true && s.async === false) return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof t > "u" || t === null) return a(new Error("marked(): input parameter is undefined or null"));
      if (typeof t != "string") return a(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(t) + ", string expected"));
      if (o.hooks && ((o.async || this.#e || o.hooks !== this.defaults.hooks) && Object.getPrototypeOf(o.hooks) === ne.prototype && (o.hooks = Object.assign(Object.create(ne.prototype), o.hooks)), o.hooks.options = o, o.hooks.block = e), o.async) return (async () => {
        let c = o.hooks ? await o.hooks.preprocess(t) : t, p = await (o.hooks ? await o.hooks.provideLexer(e) : e ? q.lex : q.lexInline)(c, o), f = o.hooks ? await o.hooks.processAllTokens(p) : p;
        o.walkTokens && await Promise.all(this.walkTokensWithExtensions(f, o.walkTokens, o.extensions));
        let h = await (o.hooks ? await o.hooks.provideParser(e) : e ? j.parse : j.parseInline)(f, o);
        return o.hooks ? await o.hooks.postprocess(h) : h;
      })().catch(a);
      let l = o.hooks;
      try {
        l && (this.#e++, t = l.preprocess(t));
        let d = (o.hooks ? o.hooks.provideLexer(e) : e ? q.lex : q.lexInline)(t, o);
        o.hooks && (d = o.hooks.processAllTokens(d)), o.walkTokens && this.walkTokensWithExtensions(d, o.walkTokens, o.extensions);
        let f = (o.hooks ? o.hooks.provideParser(e) : e ? j.parse : j.parseInline)(d, o);
        return o.hooks && (f = o.hooks.postprocess(f)), f;
      } catch (c) {
        return a(c);
      } finally {
        l && this.#e--;
      }
    };
  }
  #n(e, n) {
    return (t) => {
      let r = t instanceof Error ? t : new Error(String(t)), s = r.message + `
Please report this to https://github.com/markedjs/marked.`;
      if (e) {
        let o = "<p>An error occurred:</p><pre>" + N(s, true) + "</pre>";
        return n ? Promise.resolve(o) : o;
      }
      try {
        r.message = s;
      } catch {
      }
      if (n) return Promise.reject(r);
      throw r;
    };
  }
};
var be = new De();
function $(i2, e) {
  return be.parse(i2, e);
}
function Fs(i2, e) {
  return be.parseInline(i2, e);
}
$.options = $.setOptions = function(i2) {
  return be.setOptions(i2), $.defaults = be.defaults, ht($.defaults), $;
};
$.getDefaults = we;
$.defaults = W;
function js(...i2) {
  return be.use(...i2), $.defaults = be.defaults, ht($.defaults), $;
}
$.use = js;
$.walkTokens = function(i2, e) {
  return be.walkTokens(i2, e);
};
$.parseInline = Fs;
$.Parser = j;
$.parser = j.parse;
$.Renderer = oe;
$.TextRenderer = ce;
$.Lexer = q;
$.lexer = q.lex;
$.Tokenizer = z;
$.Hooks = ne;
$.parse = $;
var Ai = $.options;
var Ei = $.setOptions;
var $i = $.walkTokens;
var Mi = $.parseInline;
var Hi = j.parse;
var Di = q.lex;

// node_modules/dompurify/dist/purify.es.mjs
function _OverloadYield(e, d) {
  this.v = e, this.k = d;
}
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
  if (null != t) {
    var e, n, i2, a, o = [], u = true, f = false;
    try {
      if (i2 = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        u = false;
      } else for (; !(u = (e = i2.call(t)).done) && (o.push(e.value), o.length !== l); u = true) ;
    } catch (r2) {
      f = true, n = r2;
    } finally {
      try {
        if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return;
      } finally {
        if (f) throw n;
      }
    }
    return o;
  }
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _slicedToArray(r, e) {
  return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}
function AsyncGenerator(e) {
  var t, n;
  function resume(t2, n2) {
    try {
      var r = e[t2](n2), o = r.value, u = o instanceof _OverloadYield;
      Promise.resolve(u ? o.v : o).then(function(n3) {
        if (u) {
          var i2 = "return" === t2 && o.k ? t2 : "next";
          if (!o.k || n3.done) return resume(i2, n3);
          n3 = e[i2](n3).value;
        }
        settle(!!r.done, n3);
      }, function(e2) {
        resume("throw", e2);
      });
    } catch (e2) {
      settle(2, e2);
    }
  }
  function settle(e2, r) {
    2 === e2 ? t.reject(r) : t.resolve({
      value: r,
      done: e2
    }), (t = t.next) ? resume(t.key, t.arg) : n = null;
  }
  this._invoke = function(e2, r) {
    return new Promise(function(o, u) {
      var i2 = {
        key: e2,
        arg: r,
        resolve: o,
        reject: u,
        next: null
      };
      n ? n = n.next = i2 : (t = n = i2, resume(e2, r));
    });
  }, "function" != typeof e.return && (this.return = void 0);
}
AsyncGenerator.prototype["function" == typeof Symbol && Symbol.asyncIterator || "@@asyncIterator"] = function() {
  return this;
}, AsyncGenerator.prototype.next = function(e) {
  return this._invoke("next", e);
}, AsyncGenerator.prototype.throw = function(e) {
  return this._invoke("throw", e);
}, AsyncGenerator.prototype.return = function(e) {
  return this._invoke("return", e);
};
var entries = Object.entries;
var objectKeys = Object.keys;
var setPrototypeOf = Object.setPrototypeOf;
var getPrototypeOf = Object.getPrototypeOf;
var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
var freeze = Object.freeze;
var seal = Object.seal;
var create = Object.create;
var apply = Reflect.apply;
var construct = Reflect.construct;
var NODE_TYPE = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
};
var arrayForEach = unapply(Array.prototype.forEach);
var arrayLastIndexOf = unapply(Array.prototype.lastIndexOf);
var arrayPop = unapply(Array.prototype.pop);
var arrayPush = unapply(Array.prototype.push);
var arraySlice = unapply(Array.prototype.slice);
var arraySplice = unapply(Array.prototype.splice);
var arrayIsArray = Array.isArray;
var setCreate = unconstruct(Set);
var setAdd = unapply(Set.prototype.add);
var setHas = unapply(Set.prototype.has);
var setDelete = unapply(Set.prototype.delete);
var mapCreate = unconstruct(Map);
var mapGet = unapply(Map.prototype.get);
var mapSet = unapply(Map.prototype.set);
var stringToLowerCase = unapply(String.prototype.toLowerCase);
var stringToString = unapply(String.prototype.toString);
var stringMatch = unapply(String.prototype.match);
var stringReplace = unapply(String.prototype.replace);
var stringIndexOf = unapply(String.prototype.indexOf);
var stringTrim = unapply(String.prototype.trim);
var numberToString = unapply(Number.prototype.toString);
var booleanToString = unapply(Boolean.prototype.toString);
var bigintToString = typeof BigInt === "undefined" ? null : unapply(BigInt.prototype.toString);
var symbolToString = typeof Symbol === "undefined" ? null : unapply(Symbol.prototype.toString);
var objectHasOwnProperty = unapply(Object.prototype.hasOwnProperty);
var objectToString = unapply(Object.prototype.toString);
var regExpTestRaw = RegExp.prototype.test;
var regExpTest = function regExpTest2(regExp, value) {
  if (regExp instanceof RegExp) regExp.lastIndex = 0;
  return apply(regExpTestRaw, regExp, [value]);
};
var typeErrorCreate = unconstruct(TypeError);
function unapply(func) {
  return function(thisArg) {
    for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) args[_key - 1] = arguments[_key];
    return apply(func, thisArg, args);
  };
}
function unconstruct(Func) {
  return function() {
    for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) args[_key2] = arguments[_key2];
    return construct(Func, args);
  };
}
function addToSet(set, array) {
  let transformCaseFunc = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : stringToLowerCase;
  setPrototypeOf(set, null);
  if (!arrayIsArray(array)) return set;
  let l = array.length;
  while (l--) {
    const element = array[l];
    set[typeof element === "string" ? transformCaseFunc(element) : element] = true;
  }
  return set;
}
function cleanArray(array) {
  const copy = [];
  for (let index = 0; index < array.length; index++) copy[index] = objectHasOwnProperty(array, index) ? array[index] : null;
  return copy;
}
function clone(object) {
  const newObject = create(null);
  for (const _ref of entries(object)) {
    var _ref2 = _slicedToArray(_ref, 2);
    const property = _ref2[0];
    const value = _ref2[1];
    if (arrayIsArray(value)) newObject[property] = cleanArray(value);
    else if (value && typeof value === "object" && value.constructor === Object) newObject[property] = clone(value);
    else newObject[property] = value;
  }
  return newObject;
}
function cloneSet(set) {
  const newSet = create(null);
  const keys = objectKeys(set);
  let l = keys.length;
  while (l--) newSet[keys[l]] = set[keys[l]];
  return newSet;
}
function stringifyValue(value) {
  switch (typeof value) {
    case "string":
      return value;
    case "number":
      return numberToString(value);
    case "boolean":
      return booleanToString(value);
    case "bigint":
      return bigintToString ? bigintToString(value) : "0";
    case "symbol":
      return symbolToString ? symbolToString(value) : "Symbol()";
    case "undefined":
      return objectToString(value);
    case "function":
    case "object": {
      if (value === null) return objectToString(value);
      const valueAsRecord = value;
      const valueToString = lookupGetter(valueAsRecord, "toString");
      if (typeof valueToString === "function") {
        const stringified = valueToString(valueAsRecord);
        return typeof stringified === "string" ? stringified : objectToString(stringified);
      }
      return objectToString(value);
    }
    default:
      return objectToString(value);
  }
}
function lookupGetter(object, prop) {
  while (object !== null) {
    const desc = getOwnPropertyDescriptor(object, prop);
    if (desc) {
      if (desc.get) return unapply(desc.get);
      if (typeof desc.value === "function") return unapply(desc.value);
    }
    object = getPrototypeOf(object);
  }
  function fallbackValue() {
    return null;
  }
  return fallbackValue;
}
function lookupAccessor(object, prop) {
  while (object !== null) {
    const desc = getOwnPropertyDescriptor(object, prop);
    if (desc) return desc.get ? unapply(desc.get) : null;
    object = getPrototypeOf(object);
  }
  return null;
}
function isRegex(value) {
  if (!value) return false;
  try {
    regExpTest(value, "");
    return true;
  } catch (_unused) {
    return false;
  }
}
var html$1 = freeze([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]);
var svg$1 = freeze([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]);
var svgFilters = freeze([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]);
var svgDisallowed = freeze([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]);
var mathMl$1 = freeze([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]);
var mathMlDisallowed = freeze([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "none"
]);
var text = freeze(["#text"]);
var html = freeze([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]);
var svg = freeze([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]);
var mathMl = freeze([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]);
var xml = freeze([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]);
var MUSTACHE_EXPR = seal(/{{[\w\W]*|^[\w\W]*}}/g);
var ERB_EXPR = seal(/<%[\w\W]*|^[\w\W]*%>/g);
var TMPLIT_EXPR = seal(/\${[\w\W]*/g);
var TMPL_MARKER = seal(/{{|}}|\${|<%|%>/);
var TMPL_MARKER_TRAILING = seal(/[{}%$<]+$/g);
var NON_WHITESPACE = seal(/[^\t\n\f\r ]/);
var NUL = seal(/\u0000/g);
var DATA_ATTR = seal(/^data-[\-\w.\u00B7-\uFFFF]+$/);
var ARIA_ATTR = seal(/^aria-[\-\w]+$/);
var IS_ALLOWED_URI = seal(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i);
var IS_SCRIPT_OR_DATA = seal(/^(?:\w+script|data):/i);
var ATTR_WHITESPACE = seal(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g);
var DOCTYPE_NAME = seal(/^html$/i);
var CUSTOM_ELEMENT = seal(/^[a-z][.\w]*(-[.\w]+)+$/i);
var ELEMENT_MARKUP_PROBE = seal(/<[/\w!]/g);
var COMMENT_MARKUP_PROBE = seal(/<[/\w]/g);
var COMMENT_UNSAFE = seal(/<[/\w]|^-?>|--!?>|<!-$/g);
var FALLBACK_TAG_CLOSE = seal(/<\/no(script|embed|frames)/i);
var SELF_CLOSING_TAG = seal(/\/>/i);
var ATTR_VALUE_BREAKOUT = seal(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i);
var LEADING_WHITESPACE = seal(/^[\r\n\t ]+/);
function createInPlaceSanitizer(env) {
  const getAttributes = env.getAttributes, getChildNodes = env.getChildNodes, getParentNode = env.getParentNode, getShadowRoot = env.getShadowRoot, removeChild = env.removeChild, MutationObserver = env.MutationObserver, readNodeType = env.readNodeType, readNodeName = env.readNodeName, isDocumentFragment = env.isDocumentFragment, stripAttributeNode = env.stripAttributeNode, isPatchLinkageAttribute = env.isPatchLinkageAttribute, transformCase = env.transformCase, isAllowedAttribute = env.isAllowedAttribute, isSafeForXml = env.isSafeForXml, getRemoved = env.getRemoved, createNodeIterator = env.createNodeIterator, sanitizeNode = env.sanitizeNode, runShadowNodeHooks = env.runShadowNodeHooks;
  let visitedNodes = null;
  let returnCounts = null;
  const saveTracking = function saveTracking2() {
    return {
      visitedNodes,
      returnCounts
    };
  };
  const startTracking = function startTracking2() {
    visitedNodes = setCreate();
    returnCounts = mapCreate();
  };
  const restoreTracking = function restoreTracking2(saved) {
    visitedNodes = saved.visitedNodes;
    returnCounts = saved.returnCounts;
  };
  const walkTree = function walkTree2(root, visit) {
    let intoShadow = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
    const stack = [root];
    while (stack.length > 0) {
      const node = stack.pop();
      if (visit(node) === false) continue;
      if (intoShadow && readNodeType(node) === NODE_TYPE.element) {
        const shadowRoot = getShadowRoot(node);
        if (isDocumentFragment(shadowRoot)) stack.push(shadowRoot);
      }
      const childNodes = getChildNodes(node);
      if (childNodes) for (let i2 = childNodes.length - 1; i2 >= 0; --i2) stack.push(childNodes[i2]);
    }
  };
  const stripAttributes = function stripAttributes2(element, keepAllowed) {
    const attributes = getAttributes(element);
    if (!attributes) return;
    for (let i2 = attributes.length - 1; i2 >= 0; --i2) {
      const attribute = attributes[i2];
      const name = attribute && attribute.name;
      if (typeof name === "string" && !(keepAllowed && isAllowedAttribute(name))) stripAttributeNode(element, attribute, name);
    }
  };
  const neutralizeSubtree = function neutralizeSubtree2(root) {
    walkTree(root, (node) => {
      if (readNodeType(node) === NODE_TYPE.element) stripAttributes(node, true);
    });
  };
  const neutralizeRoot = function neutralizeRoot2(root) {
    neutralizeSubtree(root);
    const childNodes = getChildNodes(root);
    if (childNodes) arrayForEach(arraySlice(childNodes), (child) => {
      try {
        removeChild(root, child);
      } catch (_) {
      }
    });
    if (readNodeType(root) === NODE_TYPE.element) stripAttributes(root, false);
  };
  const collectLiveNodes = function collectLiveNodes2(root) {
    const nodes = [];
    walkTree(root, (node) => {
      nodes.push(node);
    }, true);
    return nodes;
  };
  const observeMirrorTargets = function observeMirrorTargets2(before) {
    let observer = null;
    if (!MutationObserver) return observer;
    arrayForEach(before, (node) => {
      if (readNodeType(node) === NODE_TYPE.element && transformCase(readNodeName(node)) === "selectedcontent") {
        observer = observer || new MutationObserver(() => void 0);
        observer.observe(node, { childList: true });
      }
    });
    return observer;
  };
  const neutralizeMirrorCopies = function neutralizeMirrorCopies2(observer) {
    arrayForEach(observer.takeRecords(), (record) => {
      arrayForEach(record.addedNodes, neutralizeSubtree);
      arrayForEach(record.removedNodes, neutralizeSubtree);
    });
    observer.disconnect();
  };
  const neutralizeEscapedElements = function neutralizeEscapedElements2(root, before) {
    const reachable = setCreate();
    arrayForEach(collectLiveNodes(root), (node) => {
      if (readNodeType(node) === NODE_TYPE.element) setAdd(reachable, node);
    });
    arrayForEach(before, (node) => {
      if (readNodeType(node) === NODE_TYPE.element && !setHas(reachable, node)) stripAttributes(node, true);
    });
  };
  const neutralizeDiscarded = function neutralizeDiscarded2(root, before) {
    let rootRemoved = false;
    arrayForEach(getRemoved(), (entry) => {
      if (entry.element) {
        rootRemoved = rootRemoved || entry.element === root;
        neutralizeSubtree(entry.element);
      }
    });
    neutralizeEscapedElements(root, before);
    return rootRemoved;
  };
  const failClosed = function failClosed2(root, before) {
    neutralizeRoot(root);
    neutralizeDiscarded(root, before);
  };
  const MAX_UNVISITED_ROUNDS = 8;
  const TREE_KEPT_CHANGING = "the tree kept changing during in-place sanitization; refusing to return it";
  const markVisited = function markVisited2(node) {
    if (!visitedNodes) return;
    setAdd(visitedNodes, node);
    const returns = mapGet(returnCounts, node);
    if (returns === void 0) return;
    if (returns >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate(TREE_KEPT_CHANGING);
    mapSet(returnCounts, node, returns + 1);
  };
  const unmarkVisited = function unmarkVisited2(node) {
    if (!visitedNodes) return;
    setDelete(visitedNodes, node);
    if (mapGet(returnCounts, node) === void 0) mapSet(returnCounts, node, 0);
  };
  const sanitizeUnvisitedIn = function sanitizeUnvisitedIn2(container, inShadow, root, original) {
    const iterator = createNodeIterator(container);
    let node;
    while (node = iterator.nextNode()) {
      if (!setHas(original, node) || setHas(visitedNodes, node)) continue;
      if (inShadow) runShadowNodeHooks(node);
      sanitizeNode(node, root);
    }
  };
  return {
    saveTracking,
    startTracking,
    restoreTracking,
    markVisited,
    unmarkVisited,
    neutralizeSubtree,
    neutralizePatchLinkage: function neutralizePatchLinkage(root) {
      if (!isSafeForXml()) return;
      walkTree(root, (node) => {
        const nodeType = readNodeType(node);
        if (nodeType === NODE_TYPE.processingInstruction || nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, node.data)) {
          const parentNode = node === root ? null : getParentNode(node);
          if (parentNode) {
            arrayPush(getRemoved(), { element: node });
            removeChild(parentNode, node);
          }
          return false;
        }
        if (nodeType === NODE_TYPE.element) {
          const element = node;
          const lcTag = transformCase(readNodeName(node));
          try {
            if (element.hasAttribute && element.hasAttribute("patchsrc")) element.removeAttribute("patchsrc");
            if (element.hasAttribute && element.hasAttribute("for") && isPatchLinkageAttribute("for", lcTag)) element.removeAttribute("for");
          } catch (_) {
          }
        }
        return true;
      });
    },
    collectLiveNodes,
    observeMirrorTargets,
    neutralizeMirrorCopies,
    sanitizeUnvisitedNodes: function sanitizeUnvisitedNodes(root, before) {
      const visited = visitedNodes;
      let original = null;
      const getOriginal = () => {
        if (!original) {
          original = setCreate();
          arrayForEach(before, (beforeNode) => {
            setAdd(original, beforeNode);
          });
        }
        return original;
      };
      for (let round = 0; ; round++) {
        const live = collectLiveNodes(root);
        const containers = [root];
        let pending = false;
        arrayForEach(live, (node) => {
          if (readNodeType(node) === NODE_TYPE.documentFragment) arrayPush(containers, node);
          else if (!pending && !setHas(visited, node)) pending = setHas(getOriginal(), node);
        });
        if (!pending) return;
        if (round >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate(TREE_KEPT_CHANGING);
        arrayForEach(containers, (container, index) => {
          sanitizeUnvisitedIn(container, index > 0, root, getOriginal());
        });
      }
    },
    neutralizeDiscarded,
    failClosed
  };
}
var LITERAL_TEXT_ELEMENTS = freeze(addToSet({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
]));
var ESCAPABLE_TEXT_ELEMENTS = freeze(addToSet({}, ["textarea", "title"]));
var VOID_ELEMENTS = freeze(addToSet({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
]));
var getGlobal = function getGlobal2() {
  return typeof window === "undefined" ? null : window;
};
var _createTrustedTypesPolicy = function _createTrustedTypesPolicy2(trustedTypes, purifyHostElement) {
  if (typeof trustedTypes !== "object" || typeof trustedTypes.createPolicy !== "function") return null;
  let suffix = null;
  const ATTR_NAME = "data-tt-policy-suffix";
  if (purifyHostElement && purifyHostElement.hasAttribute(ATTR_NAME)) suffix = purifyHostElement.getAttribute(ATTR_NAME);
  const policyName = "dompurify" + (suffix ? "#" + suffix : "");
  try {
    return trustedTypes.createPolicy(policyName, {
      createHTML(html2) {
        return html2;
      },
      createScriptURL(scriptUrl) {
        return scriptUrl;
      }
    });
  } catch (_) {
    console.warn("TrustedTypes policy " + policyName + " could not be created.");
    return null;
  }
};
var _createHooksMap = function _createHooksMap2() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
};
var _resolveSetOption = function _resolveSetOption2(cfg, key, fallback, options) {
  return objectHasOwnProperty(cfg, key) && arrayIsArray(cfg[key]) ? addToSet(options.base ? cloneSet(options.base) : {}, cfg[key], options.transform) : fallback;
};
var _resolveObjectOption = function _resolveObjectOption2(cfg, key, fallback) {
  const value = objectHasOwnProperty(cfg, key) ? cfg[key] : void 0;
  return value && typeof value === "object" ? clone(value) : fallback;
};
function createDOMPurify() {
  let window2 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : getGlobal();
  const DOMPurify = (root) => createDOMPurify(root);
  DOMPurify.version = "3.5.2";
  DOMPurify.removed = [];
  if (!window2 || !window2.document || window2.document.nodeType !== NODE_TYPE.document || !window2.Element) {
    DOMPurify.isSupported = false;
    return DOMPurify;
  }
  let document2 = window2.document;
  const originalDocument = document2;
  const HTMLTemplateElement = window2.HTMLTemplateElement, Node = window2.Node, Element = window2.Element, NodeFilter = window2.NodeFilter, DOMParser = window2.DOMParser, MutationObserver = window2.MutationObserver, trustedTypes = window2.trustedTypes;
  const ElementPrototype = Element.prototype;
  const removeChild = lookupGetter(ElementPrototype, "removeChild");
  const removeAttributeNode = lookupGetter(ElementPrototype, "removeAttributeNode");
  const getNextSibling = lookupGetter(ElementPrototype, "nextSibling");
  const closest = lookupGetter(ElementPrototype, "closest");
  const getChildNodes = lookupGetter(ElementPrototype, "childNodes");
  const getParentNode = lookupGetter(ElementPrototype, "parentNode");
  const getShadowRoot = lookupGetter(ElementPrototype, "shadowRoot");
  const getAttributes = lookupGetter(ElementPrototype, "attributes");
  const getNodeType = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeType") : null;
  const getNodeName = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeName") : null;
  const getOwnerDocument = Node && Node.prototype ? lookupGetter(Node.prototype, "ownerDocument") : null;
  const _readNodeType = function _readNodeType2(node) {
    return getNodeType ? getNodeType(node) : node.nodeType;
  };
  const _readNodeName = function _readNodeName2(node) {
    return getNodeName ? getNodeName(node) : node.nodeName;
  };
  const hostScript = originalDocument.currentScript;
  const currentScript = hostScript && getNodeName && stringToLowerCase(getNodeName(hostScript)) === "script" ? hostScript : null;
  const getNamespaceURI = lookupAccessor(ElementPrototype, "namespaceURI");
  const _readNamespaceURI = function _readNamespaceURI2(element) {
    return getNamespaceURI ? getNamespaceURI(element) : element.namespaceURI;
  };
  const _readAttributes = function _readAttributes2(node) {
    return _readNodeType(node) === NODE_TYPE.element ? getAttributes(node) : null;
  };
  if (typeof HTMLTemplateElement === "function") {
    const template = document2.createElement("template");
    if (template.content && template.content.ownerDocument) document2 = template.content.ownerDocument;
  }
  let trustedTypesPolicy;
  let emptyHTML = "";
  let defaultTrustedTypesPolicy;
  let defaultTrustedTypesPolicyResolved = false;
  let IN_TRUSTED_TYPES_POLICY = 0;
  const _assertNotInTrustedTypesPolicy = function _assertNotInTrustedTypesPolicy2() {
    if (IN_TRUSTED_TYPES_POLICY > 0) throw typeErrorCreate('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  };
  const _callTrustedTypesPolicy = function _callTrustedTypesPolicy2(method, value) {
    _assertNotInTrustedTypesPolicy();
    IN_TRUSTED_TYPES_POLICY++;
    try {
      return trustedTypesPolicy[method](value);
    } finally {
      IN_TRUSTED_TYPES_POLICY--;
    }
  };
  const _createTrustedHTML = function _createTrustedHTML2(html2) {
    return _callTrustedTypesPolicy("createHTML", html2);
  };
  const _createTrustedScriptURL = function _createTrustedScriptURL2(scriptUrl) {
    return _callTrustedTypesPolicy("createScriptURL", scriptUrl);
  };
  const _signOutput = function _signOutput2(html2) {
    return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? _createTrustedHTML(html2) : html2;
  };
  const _getDefaultTrustedTypesPolicy = function _getDefaultTrustedTypesPolicy2() {
    if (!defaultTrustedTypesPolicyResolved) {
      defaultTrustedTypesPolicy = _createTrustedTypesPolicy(trustedTypes, currentScript);
      defaultTrustedTypesPolicyResolved = true;
    }
    return defaultTrustedTypesPolicy;
  };
  const _document = document2, implementation = _document.implementation, createNodeIterator = _document.createNodeIterator, createDocumentFragment = _document.createDocumentFragment, getElementsByTagName = _document.getElementsByTagName;
  const importNode = originalDocument.importNode;
  let hooks = _createHooksMap();
  DOMPurify.isSupported = Boolean(implementation) && typeof implementation.createDocument === "function";
  const MUSTACHE_EXPR$1 = MUSTACHE_EXPR, ERB_EXPR$1 = ERB_EXPR, TMPLIT_EXPR$1 = TMPLIT_EXPR, DATA_ATTR$1 = DATA_ATTR, ARIA_ATTR$1 = ARIA_ATTR, IS_SCRIPT_OR_DATA$1 = IS_SCRIPT_OR_DATA, ATTR_WHITESPACE$1 = ATTR_WHITESPACE, CUSTOM_ELEMENT$1 = CUSTOM_ELEMENT;
  let IS_ALLOWED_URI$1 = IS_ALLOWED_URI;
  let ALLOWED_TAGS = null;
  const DEFAULT_ALLOWED_TAGS = addToSet({}, [
    ...html$1,
    ...svg$1,
    ...svgFilters,
    ...mathMl$1,
    ...text
  ]);
  let ALLOWED_ATTR = null;
  const DEFAULT_ALLOWED_ATTR = addToSet({}, [
    ...html,
    ...svg,
    ...mathMl,
    ...xml
  ]);
  let CUSTOM_ELEMENT_HANDLING = null;
  let FORBID_TAGS = null;
  let FORBID_ATTR = null;
  let extraTagCheck = null;
  let extraAttrCheck = null;
  let ALLOW_ARIA_ATTR = true;
  let ALLOW_DATA_ATTR = true;
  let ALLOW_UNKNOWN_PROTOCOLS = false;
  let ALLOW_SELF_CLOSE_IN_ATTR = true;
  let SAFE_FOR_TEMPLATES = false;
  let SAFE_FOR_XML = true;
  let WHOLE_DOCUMENT = false;
  let SET_CONFIG = false;
  let SET_CONFIG_ALLOWED_TAGS = null;
  let SET_CONFIG_ALLOWED_ATTR = null;
  let FORCE_BODY = false;
  let RETURN_DOM = false;
  let RETURN_DOM_FRAGMENT = false;
  let RETURN_TRUSTED_TYPE = false;
  let SANITIZE_DOM = true;
  let SANITIZE_NAMED_PROPS = false;
  const SANITIZE_NAMED_PROPS_PREFIX = "user-content-";
  let KEEP_CONTENT = true;
  let IN_PLACE = false;
  let SANITIZED_SHADOW_ROOTS = null;
  let USE_PROFILES = false;
  let FORBID_CONTENTS = null;
  const DEFAULT_FORBID_CONTENTS = addToSet({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let DATA_URI_TAGS = null;
  const DEFAULT_DATA_URI_TAGS = addToSet({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let URI_SAFE_ATTRIBUTES = null;
  const DEFAULT_URI_SAFE_ATTRIBUTES = addToSet({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]);
  const MATHML_NAMESPACE = "http://www.w3.org/1998/Math/MathML";
  const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
  const HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";
  let NAMESPACE = HTML_NAMESPACE;
  let ALLOWED_NAMESPACES = null;
  const DEFAULT_ALLOWED_NAMESPACES = addToSet({}, [
    MATHML_NAMESPACE,
    SVG_NAMESPACE,
    HTML_NAMESPACE
  ], stringToString);
  const DEFAULT_MATHML_TEXT_INTEGRATION_POINTS = freeze(addToSet({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let MATHML_TEXT_INTEGRATION_POINTS = null;
  const DEFAULT_HTML_INTEGRATION_POINTS = freeze(addToSet({}, ["annotation-xml"]));
  let HTML_INTEGRATION_POINTS = null;
  const DEFAULT_CUSTOM_ELEMENT_HANDLING = freeze(create(null));
  const COMMON_SVG_AND_HTML_ELEMENTS = addToSet({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let PARSER_MEDIA_TYPE = null;
  const SUPPORTED_PARSER_MEDIA_TYPES = ["application/xhtml+xml", "text/html"];
  const DEFAULT_PARSER_MEDIA_TYPE = "text/html";
  let transformCaseFunc = null;
  let CONFIG = null;
  let ACTIVE_CONFIG = null;
  const formElement = document2.createElement("form");
  const isRegexOrFunction = function isRegexOrFunction2(testValue) {
    return testValue instanceof RegExp || testValue instanceof Function;
  };
  const _parseConfig = function _parseConfig2() {
    let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (!cfg || typeof cfg !== "object") cfg = {};
    cfg = clone(cfg);
    PARSER_MEDIA_TYPE = SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1 ? DEFAULT_PARSER_MEDIA_TYPE : cfg.PARSER_MEDIA_TYPE;
    transformCaseFunc = PARSER_MEDIA_TYPE === "application/xhtml+xml" ? stringToString : stringToLowerCase;
    ALLOWED_TAGS = _resolveSetOption(cfg, "ALLOWED_TAGS", DEFAULT_ALLOWED_TAGS, { transform: transformCaseFunc });
    ALLOWED_ATTR = _resolveSetOption(cfg, "ALLOWED_ATTR", DEFAULT_ALLOWED_ATTR, { transform: transformCaseFunc });
    ALLOWED_NAMESPACES = _resolveSetOption(cfg, "ALLOWED_NAMESPACES", DEFAULT_ALLOWED_NAMESPACES, { transform: stringToString });
    URI_SAFE_ATTRIBUTES = _resolveSetOption(cfg, "ADD_URI_SAFE_ATTR", DEFAULT_URI_SAFE_ATTRIBUTES, {
      transform: transformCaseFunc,
      base: DEFAULT_URI_SAFE_ATTRIBUTES
    });
    DATA_URI_TAGS = _resolveSetOption(cfg, "ADD_DATA_URI_TAGS", DEFAULT_DATA_URI_TAGS, {
      transform: transformCaseFunc,
      base: DEFAULT_DATA_URI_TAGS
    });
    FORBID_CONTENTS = _resolveSetOption(cfg, "FORBID_CONTENTS", DEFAULT_FORBID_CONTENTS, { transform: transformCaseFunc });
    FORBID_TAGS = _resolveSetOption(cfg, "FORBID_TAGS", create(null), { transform: transformCaseFunc });
    FORBID_ATTR = _resolveSetOption(cfg, "FORBID_ATTR", create(null), { transform: transformCaseFunc });
    USE_PROFILES = objectHasOwnProperty(cfg, "USE_PROFILES") ? cfg.USE_PROFILES && typeof cfg.USE_PROFILES === "object" ? clone(cfg.USE_PROFILES) : cfg.USE_PROFILES : false;
    ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false;
    ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false;
    ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false;
    ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false;
    SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false;
    SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false;
    WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false;
    RETURN_DOM = cfg.RETURN_DOM || false;
    RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false;
    RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false;
    FORCE_BODY = cfg.FORCE_BODY || false;
    SANITIZE_DOM = cfg.SANITIZE_DOM !== false;
    SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false;
    KEEP_CONTENT = cfg.KEEP_CONTENT !== false;
    IN_PLACE = cfg.IN_PLACE || false;
    IS_ALLOWED_URI$1 = isRegex(cfg.ALLOWED_URI_REGEXP) ? cfg.ALLOWED_URI_REGEXP : IS_ALLOWED_URI;
    NAMESPACE = typeof cfg.NAMESPACE === "string" ? cfg.NAMESPACE : HTML_NAMESPACE;
    MATHML_TEXT_INTEGRATION_POINTS = _resolveObjectOption(cfg, "MATHML_TEXT_INTEGRATION_POINTS", DEFAULT_MATHML_TEXT_INTEGRATION_POINTS);
    HTML_INTEGRATION_POINTS = _resolveObjectOption(cfg, "HTML_INTEGRATION_POINTS", DEFAULT_HTML_INTEGRATION_POINTS);
    const customElementHandling = _resolveObjectOption(cfg, "CUSTOM_ELEMENT_HANDLING", DEFAULT_CUSTOM_ELEMENT_HANDLING);
    CUSTOM_ELEMENT_HANDLING = create(null);
    if (objectHasOwnProperty(customElementHandling, "tagNameCheck") && isRegexOrFunction(customElementHandling.tagNameCheck)) CUSTOM_ELEMENT_HANDLING.tagNameCheck = customElementHandling.tagNameCheck;
    if (objectHasOwnProperty(customElementHandling, "attributeNameCheck") && isRegexOrFunction(customElementHandling.attributeNameCheck)) CUSTOM_ELEMENT_HANDLING.attributeNameCheck = customElementHandling.attributeNameCheck;
    if (objectHasOwnProperty(customElementHandling, "allowCustomizedBuiltInElements") && typeof customElementHandling.allowCustomizedBuiltInElements === "boolean") CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements = customElementHandling.allowCustomizedBuiltInElements;
    seal(CUSTOM_ELEMENT_HANDLING);
    if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
    if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
    if (USE_PROFILES) {
      if ((objectHasOwnProperty(cfg, "ALLOWED_TAGS") || objectHasOwnProperty(cfg, "ALLOWED_ATTR")) && typeof console !== "undefined" && typeof console.warn === "function") console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.");
      ALLOWED_TAGS = addToSet({}, text);
      ALLOWED_ATTR = create(null);
      if (USE_PROFILES.html === true) {
        addToSet(ALLOWED_TAGS, html$1);
        addToSet(ALLOWED_ATTR, html);
      }
      if (USE_PROFILES.svg === true) {
        addToSet(ALLOWED_TAGS, svg$1);
        addToSet(ALLOWED_ATTR, svg);
        addToSet(ALLOWED_ATTR, xml);
      }
      if (USE_PROFILES.svgFilters === true) {
        addToSet(ALLOWED_TAGS, svgFilters);
        addToSet(ALLOWED_ATTR, svg);
        addToSet(ALLOWED_ATTR, xml);
      }
      if (USE_PROFILES.mathMl === true) {
        addToSet(ALLOWED_TAGS, mathMl$1);
        addToSet(ALLOWED_ATTR, mathMl);
        addToSet(ALLOWED_ATTR, xml);
      }
    }
    extraTagCheck = null;
    extraAttrCheck = null;
    if (objectHasOwnProperty(cfg, "ADD_TAGS")) {
      if (typeof cfg.ADD_TAGS === "function") extraTagCheck = cfg.ADD_TAGS;
      else if (arrayIsArray(cfg.ADD_TAGS)) {
        if (ALLOWED_TAGS === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS = cloneSet(ALLOWED_TAGS);
        addToSet(ALLOWED_TAGS, cfg.ADD_TAGS, transformCaseFunc);
      }
    }
    if (objectHasOwnProperty(cfg, "ADD_ATTR")) {
      if (typeof cfg.ADD_ATTR === "function") extraAttrCheck = cfg.ADD_ATTR;
      else if (arrayIsArray(cfg.ADD_ATTR)) {
        if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = cloneSet(ALLOWED_ATTR);
        addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
      }
    }
    if (objectHasOwnProperty(cfg, "ADD_FORBID_CONTENTS") && arrayIsArray(cfg.ADD_FORBID_CONTENTS)) {
      if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = cloneSet(FORBID_CONTENTS);
      addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
    }
    if (KEEP_CONTENT) ALLOWED_TAGS["#text"] = true;
    if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS, [
      "html",
      "head",
      "body"
    ]);
    if (ALLOWED_TAGS.table) {
      ALLOWED_TAGS.tbody = true;
      delete FORBID_TAGS.tbody;
    }
    if (cfg.TRUSTED_TYPES_POLICY) {
      if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const previousTrustedTypesPolicy = trustedTypesPolicy;
      trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
      try {
        emptyHTML = _createTrustedHTML("");
      } catch (error) {
        trustedTypesPolicy = previousTrustedTypesPolicy;
        throw error;
      }
    } else if (cfg.TRUSTED_TYPES_POLICY === null) {
      trustedTypesPolicy = void 0;
      emptyHTML = "";
    } else {
      if (trustedTypesPolicy === void 0) trustedTypesPolicy = _getDefaultTrustedTypesPolicy();
      if (trustedTypesPolicy && typeof emptyHTML === "string") emptyHTML = _createTrustedHTML("");
    }
    CONFIG = freeze(cfg);
  };
  const ALL_SVG_TAGS = addToSet({}, [
    ...svg$1,
    ...svgFilters,
    ...svgDisallowed
  ]);
  const ALL_MATHML_TAGS = addToSet({}, [...mathMl$1, ...mathMlDisallowed]);
  const _checkSvgNamespace = function _checkSvgNamespace2(tagName, parentNamespace, parentTagName) {
    if (parentNamespace === HTML_NAMESPACE) return tagName === "svg";
    if (parentNamespace === MATHML_NAMESPACE) return tagName === "svg" && (parentTagName === "annotation-xml" || MATHML_TEXT_INTEGRATION_POINTS[parentTagName]);
    return Boolean(ALL_SVG_TAGS[tagName]);
  };
  const _checkMathMlNamespace = function _checkMathMlNamespace2(tagName, parentNamespace, parentTagName) {
    if (parentNamespace === HTML_NAMESPACE) return tagName === "math";
    if (parentNamespace === SVG_NAMESPACE) return tagName === "math" && HTML_INTEGRATION_POINTS[parentTagName];
    return Boolean(ALL_MATHML_TAGS[tagName]);
  };
  const _checkHtmlNamespace = function _checkHtmlNamespace2(tagName, parentNamespace, parentTagName) {
    if (parentNamespace === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
    if (parentNamespace === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName]) return false;
    return !ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName]);
  };
  const _checkValidNamespace = function _checkValidNamespace2(element) {
    const elementNamespace = _readNamespaceURI(element);
    const tagName = stringToLowerCase(_readNodeName(element));
    const parentNode = getParentNode(element);
    let parentNamespace = NAMESPACE;
    let parentTagName = "template";
    if (parentNode && _readNodeType(parentNode) === NODE_TYPE.element) {
      parentNamespace = _readNamespaceURI(parentNode);
      parentTagName = stringToLowerCase(_readNodeName(parentNode));
    }
    if (!ALLOWED_NAMESPACES[elementNamespace]) return false;
    if (elementNamespace === SVG_NAMESPACE) return _checkSvgNamespace(tagName, parentNamespace, parentTagName);
    if (elementNamespace === MATHML_NAMESPACE) return _checkMathMlNamespace(tagName, parentNamespace, parentTagName);
    if (elementNamespace === HTML_NAMESPACE) return _checkHtmlNamespace(tagName, parentNamespace, parentTagName);
    return PARSER_MEDIA_TYPE === "application/xhtml+xml";
  };
  const _forceRemove = function _forceRemove2(node) {
    arrayPush(DOMPurify.removed, { element: node });
    inPlaceTree.unmarkVisited(node);
    const parentNode = node ? getParentNode(node) : null;
    if (!parentNode) throw typeErrorCreate("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    removeChild(parentNode, node);
  };
  const _stripAttributeNode = function _stripAttributeNode2(element, attribute, name) {
    try {
      removeAttributeNode(element, attribute);
    } catch (_) {
      try {
        element.removeAttribute(name);
      } catch (_2) {
      }
    }
  };
  const _removeAttribute = function _removeAttribute2(name, element, attr) {
    if (!attr) try {
      attr = element.getAttributeNode(name);
    } catch (_) {
      attr = null;
    }
    arrayPush(DOMPurify.removed, {
      attribute: attr || null,
      from: element
    });
    if (attr) _stripAttributeNode(element, attr, name);
    else try {
      element.removeAttribute(name);
    } catch (_) {
    }
    if (name === "is") {
      if (RETURN_DOM || RETURN_DOM_FRAGMENT) try {
        _forceRemove(element);
      } catch (_) {
      }
      else try {
        element.setAttribute(name, "");
      } catch (_) {
      }
    }
  };
  const _isPatchLinkageAttribute = function _isPatchLinkageAttribute2(lcName, lcTag) {
    if (!SAFE_FOR_XML) return false;
    if (lcName === "patchsrc") return true;
    return lcName === "for" && lcTag !== "label" && lcTag !== "output";
  };
  const inPlaceTree = createInPlaceSanitizer({
    getAttributes,
    getChildNodes,
    getParentNode,
    getShadowRoot,
    removeChild,
    MutationObserver,
    readNodeType: _readNodeType,
    readNodeName: _readNodeName,
    isDocumentFragment: (value) => _isDocumentFragment(value),
    stripAttributeNode: _stripAttributeNode,
    isPatchLinkageAttribute: _isPatchLinkageAttribute,
    transformCase: (name) => transformCaseFunc(name),
    isAllowedAttribute: (name) => Boolean(ALLOWED_ATTR[transformCaseFunc(name)]),
    isSafeForXml: () => SAFE_FOR_XML,
    getRemoved: () => DOMPurify.removed,
    createNodeIterator: (root) => _createNodeIterator(root),
    sanitizeNode(node, root) {
      _sanitizeNode(node, root);
    },
    runShadowNodeHooks(node) {
      _executeHooks(hooks.uponSanitizeShadowNode, node, null);
    }
  });
  const _removeForceBodyMarker = function _removeForceBodyMarker2(body) {
    const marker = getChildNodes(body)[0];
    if (marker && stringToLowerCase(_readNodeName(marker)) === "remove") _forceRemove(marker);
  };
  const _initDocument = function _initDocument2(dirty) {
    let doc = null;
    let leadingWhitespace = null;
    if (FORCE_BODY) dirty = "<remove></remove>" + dirty;
    else {
      const matches = stringMatch(dirty, LEADING_WHITESPACE);
      leadingWhitespace = matches && matches[0];
    }
    if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && NAMESPACE === HTML_NAMESPACE) dirty = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + dirty + "</body></html>";
    const dirtyPayload = trustedTypesPolicy ? _createTrustedHTML(dirty) : dirty;
    if (NAMESPACE === HTML_NAMESPACE) try {
      doc = new DOMParser().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
    } catch (_) {
    }
    if (!doc || !doc.documentElement) {
      doc = implementation.createDocument(NAMESPACE, "template", null);
      try {
        doc.documentElement.innerHTML = dirtyPayload;
      } catch (_) {
      }
    }
    const body = doc.body || doc.documentElement;
    if (FORCE_BODY) _removeForceBodyMarker(body);
    if (dirty && leadingWhitespace) body.insertBefore(document2.createTextNode(leadingWhitespace), body.childNodes[0] || null);
    if (NAMESPACE === HTML_NAMESPACE) return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? "html" : "body")[0];
    return WHOLE_DOCUMENT ? doc.documentElement : body;
  };
  const _createNodeIterator = function _createNodeIterator2(root) {
    let characterDataOnly = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
    const doc = getOwnerDocument ? getOwnerDocument(root) : root.ownerDocument;
    return createNodeIterator.call(doc || root, root, (characterDataOnly ? 0 : NodeFilter.SHOW_ELEMENT) | NodeFilter.SHOW_COMMENT | NodeFilter.SHOW_TEXT | NodeFilter.SHOW_PROCESSING_INSTRUCTION | NodeFilter.SHOW_CDATA_SECTION, null);
  };
  const _stripTemplateExpressions = function _stripTemplateExpressions2(value) {
    value = stringReplace(value, MUSTACHE_EXPR$1, " ");
    value = stringReplace(value, ERB_EXPR$1, " ");
    value = stringReplace(value, TMPLIT_EXPR$1, " ");
    return value;
  };
  const _scrubTemplateExpressions2 = function _scrubTemplateExpressions(node) {
    var _node$querySelectorAl;
    _scrubOwnCharacterData(node);
    const templates = (_node$querySelectorAl = node.querySelectorAll) === null || _node$querySelectorAl === void 0 ? void 0 : _node$querySelectorAl.call(node, "template");
    if (templates) arrayForEach(templates, (tmpl) => {
      if (_isDocumentFragment(tmpl.content)) _scrubTemplateExpressions2(tmpl.content);
    });
  };
  const TABLE_STRUCTURE = "table,tbody,thead,tfoot,tr,colgroup";
  const TABLE_REORDERING_PARTS = "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr";
  const TABLE_CONTENT = addToSet({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]);
  const _fosterTableContent = function _fosterTableContent2(root) {
    var _root$querySelectorAl;
    if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return;
    const structures = (_root$querySelectorAl = root.querySelectorAll) === null || _root$querySelectorAl === void 0 ? void 0 : _root$querySelectorAl.call(root, TABLE_STRUCTURE);
    if (!structures || structures.length === 0) return;
    arrayForEach(structures, (structure) => {
      arrayForEach(arraySlice(getChildNodes(structure)), (child) => {
        const nodeType = _readNodeType(child);
        if (!(nodeType === NODE_TYPE.text ? regExpTest(NON_WHITESPACE, child.data) : nodeType === NODE_TYPE.element && !TABLE_CONTENT[stringToLowerCase(_readNodeName(child))])) return;
        let table = structure;
        while (table && stringToLowerCase(_readNodeName(table)) !== "table") table = table === root ? null : getParentNode(table);
        const tableParent = table && table !== root ? getParentNode(table) : null;
        if (tableParent) try {
          tableParent.insertBefore(child, table);
        } catch (_) {
        }
      });
    });
  };
  const _tablePartReorders = function _tablePartReorders2(root) {
    var _root$querySelectorAl2;
    if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return false;
    const parts = (_root$querySelectorAl2 = root.querySelectorAll) === null || _root$querySelectorAl2 === void 0 ? void 0 : _root$querySelectorAl2.call(root, TABLE_REORDERING_PARTS);
    if (!parts || parts.length === 0) return false;
    let reorders = false;
    arrayForEach(parts, (part) => {
      if (reorders) return;
      const parent = getParentNode(part);
      const nearest = parent && _readNodeType(parent) === NODE_TYPE.element ? closest(parent, "table,caption,td,th") : null;
      if (nearest && stringToLowerCase(_readNodeName(nearest)) !== "table") reorders = true;
    });
    return reorders;
  };
  const MARKER_TAIL_CHARS = "{}%$<";
  const MARKER_HEAD_CHARS = "{}%>";
  const _mayFormMarker = function _mayFormMarker2(trailing, leading) {
    return stringIndexOf(trailing, "{") !== -1 && stringIndexOf(leading, "{") !== -1 || stringIndexOf(trailing, "}") !== -1 && stringIndexOf(leading, "}") !== -1 || stringIndexOf(trailing, "$") !== -1 && stringIndexOf(leading, "{") !== -1 || stringIndexOf(trailing, "<") !== -1 && stringIndexOf(leading, "%") !== -1 || stringIndexOf(trailing, "%") !== -1 && stringIndexOf(leading, ">") !== -1;
  };
  const _scrubOwnCharacterData = function _scrubOwnCharacterData2(node) {
    _fosterTableContent(node);
    node.normalize();
    const walker = _createNodeIterator(node, true);
    let previousText = null;
    const trailingHalfNodes = [];
    let trailingChars = "";
    let leadingChars = "";
    let currentNode = walker.nextNode();
    while (currentNode) {
      let data = currentNode.data;
      if (regExpTest(NUL, data)) {
        data = stringReplace(data, NUL, "");
        currentNode.data = data;
      }
      if (regExpTest(TMPL_MARKER, data)) {
        data = _stripTemplateExpressions(data);
        currentNode.data = data;
      }
      if (data && _readNodeType(currentNode) === NODE_TYPE.text) {
        const first = data[0];
        const last = data.slice(-1);
        if (stringIndexOf(MARKER_TAIL_CHARS, last) !== -1) {
          trailingChars += last;
          arrayPush(trailingHalfNodes, currentNode);
        }
        if (stringIndexOf(MARKER_HEAD_CHARS, first) !== -1) leadingChars += first;
        if (previousText) {
          const tail = previousText.data;
          const boundary = tail[tail.length - 1] + data[0];
          if (regExpTest(TMPL_MARKER, boundary)) previousText.data = _stripTemplateExpressions(tail + data[0]);
        }
        previousText = currentNode;
      }
      currentNode = walker.nextNode();
    }
    if (_mayFormMarker(trailingChars, leadingChars) && _tablePartReorders(node)) arrayForEach(trailingHalfNodes, (textNode) => {
      textNode.data = stringReplace(textNode.data, TMPL_MARKER_TRAILING, "");
    });
  };
  const _isClobbered = function _isClobbered2(element) {
    const realTagName = getNodeName ? getNodeName(element) : null;
    if (typeof realTagName !== "string") return false;
    if (transformCaseFunc(realTagName) !== "form") return false;
    return typeof element.nodeName !== "string" || typeof element.textContent !== "string" || typeof element.removeChild !== "function" || element.attributes !== getAttributes(element) || typeof element.removeAttribute !== "function" || typeof element.removeAttributeNode !== "function" || typeof element.getAttributeNode !== "function" || typeof element.setAttribute !== "function" || typeof element.namespaceURI !== "string" || typeof element.insertBefore !== "function" || typeof element.hasChildNodes !== "function" || element.nodeType !== getNodeType(element) || element.childNodes !== getChildNodes(element);
  };
  const _nodeTypeOf = function _nodeTypeOf2(value) {
    if (!getNodeType || typeof value !== "object" || value === null) return null;
    try {
      const nodeType = getNodeType(value);
      return typeof nodeType === "number" ? nodeType : null;
    } catch (_) {
      return null;
    }
  };
  const _isDocumentFragment = function _isDocumentFragment2(value) {
    return _nodeTypeOf(value) === NODE_TYPE.documentFragment;
  };
  const _isNode = function _isNode2(value) {
    return _nodeTypeOf(value) !== null;
  };
  function _executeHooks(hooks2, currentNode, data) {
    if (hooks2.length === 0) return;
    arrayForEach(hooks2, (hook) => {
      hook.call(DOMPurify, currentNode, data, CONFIG);
    });
  }
  const _isMalformedElement = function _isMalformedElement2(currentNode, tagName) {
    const isVoid = Boolean(VOID_ELEMENTS[tagName]);
    const literal = Boolean(LITERAL_TEXT_ELEMENTS[tagName]);
    if (!isVoid && !literal && !ESCAPABLE_TEXT_ELEMENTS[tagName]) return false;
    if (_readNamespaceURI(currentNode) !== HTML_NAMESPACE) return false;
    if (isVoid) return currentNode.hasChildNodes();
    if (_isNode(currentNode.firstElementChild)) return true;
    return literal && typeof currentNode.textContent === "string" && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent);
  };
  const _isUnsafeNode = function _isUnsafeNode2(currentNode, tagName, nodeType, root) {
    if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && !(tagName === "body" && getParentNode(currentNode) === root) && currentNode.hasChildNodes() && !_isNode(currentNode.firstElementChild) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.innerHTML)) return true;
    if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && _isMalformedElement(currentNode, tagName)) return true;
    if (nodeType === NODE_TYPE.processingInstruction) return true;
    if (SAFE_FOR_XML && nodeType === NODE_TYPE.comment && regExpTest(COMMENT_UNSAFE, currentNode.data)) return true;
    return false;
  };
  const _matchesNameCheck = function _matchesNameCheck2(check, name) {
    if (check instanceof RegExp) return regExpTest(check, name);
    if (check instanceof Function) {
      for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
      return Boolean(check(name, ...args));
    }
    return false;
  };
  const _sanitizeDisallowedNode = function _sanitizeDisallowedNode2(currentNode, tagName, root) {
    if (!FORBID_TAGS[tagName] && _isBasicCustomElement(tagName) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)) return false;
    if (KEEP_CONTENT && !FORBID_CONTENTS[tagName] && !FORBID_CONTENTS[stringToLowerCase(tagName)]) {
      const parentNode = getParentNode(currentNode);
      const childNodes = getChildNodes(currentNode);
      if (childNodes && parentNode && currentNode !== root) {
        const childCount = childNodes.length;
        for (let i2 = childCount - 1; i2 >= 0; --i2) parentNode.insertBefore(childNodes[i2], getNextSibling(currentNode));
      }
    }
    _forceRemove(currentNode);
    return true;
  };
  const _forkSharedAllowlist = function _forkSharedAllowlist2(hookList, set, defaultSet, setConfigSet) {
    if (hookList.length === 0) return set;
    return set === defaultSet || set === setConfigSet ? cloneSet(set) : set;
  };
  const _handleHookDetachedNode = function _handleHookDetachedNode2(currentNode, root) {
    if (currentNode === root || getParentNode(currentNode) !== null) return false;
    if (IN_PLACE) inPlaceTree.neutralizeSubtree(currentNode);
    inPlaceTree.unmarkVisited(currentNode);
    return true;
  };
  const _sanitizeElements = function _sanitizeElements2(currentNode, root) {
    inPlaceTree.markVisited(currentNode);
    _executeHooks(hooks.beforeSanitizeElements, currentNode, null);
    if (_handleHookDetachedNode(currentNode, root)) return true;
    if (_isClobbered(currentNode)) {
      _forceRemove(currentNode);
      return true;
    }
    const tagName = transformCaseFunc(_readNodeName(currentNode));
    const nodeType = _readNodeType(currentNode);
    ALLOWED_TAGS = _forkSharedAllowlist(hooks.uponSanitizeElement, ALLOWED_TAGS, DEFAULT_ALLOWED_TAGS, SET_CONFIG_ALLOWED_TAGS);
    _executeHooks(hooks.uponSanitizeElement, currentNode, {
      tagName,
      allowedTags: ALLOWED_TAGS
    });
    if (_handleHookDetachedNode(currentNode, root)) return true;
    if (_isUnsafeNode(currentNode, tagName, nodeType, root)) {
      _forceRemove(currentNode);
      return true;
    }
    if ((FORBID_TAGS[tagName] || !ALLOWED_TAGS[tagName] && !(extraTagCheck && extraTagCheck(tagName))) && _sanitizeDisallowedNode(currentNode, tagName, root)) return true;
    if (nodeType === NODE_TYPE.element && !_checkValidNamespace(currentNode)) {
      _forceRemove(currentNode);
      return true;
    }
    if ((tagName === "noscript" || tagName === "noembed" || tagName === "noframes") && regExpTest(FALLBACK_TAG_CLOSE, currentNode.innerHTML)) {
      _forceRemove(currentNode);
      return true;
    }
    if (SAFE_FOR_TEMPLATES && nodeType === NODE_TYPE.text) {
      const text2 = currentNode.textContent;
      const content = _stripTemplateExpressions(text2);
      if (text2 !== content) {
        arrayPush(DOMPurify.removed, { element: currentNode.cloneNode() });
        currentNode.textContent = content;
      }
    }
    _executeHooks(hooks.afterSanitizeElements, currentNode, null);
    return _handleHookDetachedNode(currentNode, root);
  };
  const _isValidAttribute = function _isValidAttribute2(lcTag, lcName, value) {
    if (FORBID_ATTR[lcName]) return false;
    if (_isPatchLinkageAttribute(lcName, lcTag)) return false;
    if (SANITIZE_DOM && (lcName === "id" || lcName === "name") && (value in document2 || value in formElement)) return false;
    if (ALLOW_DATA_ATTR && regExpTest(DATA_ATTR$1, lcName)) return true;
    if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR$1, lcName)) return true;
    if (!(ALLOWED_ATTR[lcName] || extraAttrCheck && extraAttrCheck(lcName, lcTag))) return _isBasicCustomElement(lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName, lcTag) || lcName === "is" && CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value);
    if (URI_SAFE_ATTRIBUTES[lcName]) return true;
    const compactValue = stringReplace(value, ATTR_WHITESPACE$1, "");
    if (regExpTest(IS_ALLOWED_URI$1, compactValue)) return true;
    if ((lcName === "src" || lcName === "xlink:href" || lcName === "href") && lcTag !== "script" && stringIndexOf(value, "data:") === 0 && DATA_URI_TAGS[lcTag]) return true;
    if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA$1, compactValue)) return true;
    return !value;
  };
  const RESERVED_CUSTOM_ELEMENT_NAMES = addToSet({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]);
  const _isBasicCustomElement = function _isBasicCustomElement2(tagName) {
    return !RESERVED_CUSTOM_ELEMENT_NAMES[stringToLowerCase(tagName)] && regExpTest(CUSTOM_ELEMENT$1, tagName);
  };
  const _applyTrustedTypesToAttribute = function _applyTrustedTypesToAttribute2(lcTag, lcName, namespaceURI, value) {
    if (trustedTypesPolicy && typeof trustedTypes === "object" && typeof trustedTypes.getAttributeType === "function" && !namespaceURI) switch (trustedTypes.getAttributeType(lcTag, lcName)) {
      case "TrustedHTML":
        return _createTrustedHTML(value);
      case "TrustedScriptURL":
        return _createTrustedScriptURL(value);
    }
    return value;
  };
  const _setAttributeValue = function _setAttributeValue2(currentNode, name, namespaceURI, value) {
    try {
      if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);
      else currentNode.setAttribute(name, value);
      if (_isClobbered(currentNode)) {
        _forceRemove(currentNode);
        return false;
      }
      return true;
    } catch (_) {
      _removeAttribute(name, currentNode);
      return false;
    }
  };
  const _isUnsafeAttributeValue = function _isUnsafeAttributeValue2(name, value) {
    if (SAFE_FOR_XML && regExpTest(ATTR_VALUE_BREAKOUT, value)) return true;
    return stringToLowerCase(name) === "attributename" && stringIndexOf(value, "href") !== -1;
  };
  const _sanitizeAttributes = function _sanitizeAttributes2(currentNode, root) {
    _executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
    if (_handleHookDetachedNode(currentNode, root)) return;
    const attributes = _readAttributes(currentNode);
    if (!attributes || _isClobbered(currentNode)) return;
    ALLOWED_ATTR = _forkSharedAllowlist(hooks.uponSanitizeAttribute, ALLOWED_ATTR, DEFAULT_ALLOWED_ATTR, SET_CONFIG_ALLOWED_ATTR);
    const hookEvent = {
      attrName: "",
      attrValue: "",
      keepAttr: true,
      allowedAttributes: ALLOWED_ATTR,
      forceKeepAttr: void 0
    };
    let l = attributes.length;
    const lcTag = transformCaseFunc(_readNodeName(currentNode));
    while (l--) {
      const attr = attributes[l];
      if (!attr) continue;
      const name = attr.name, namespaceURI = attr.namespaceURI, attrValue = attr.value;
      const lcName = transformCaseFunc(name);
      const initValue = attrValue;
      let value = name === "value" ? initValue : stringTrim(initValue);
      let recreatedNamedProp = false;
      hookEvent.attrName = lcName;
      hookEvent.attrValue = value;
      hookEvent.keepAttr = true;
      hookEvent.forceKeepAttr = void 0;
      _executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
      value = hookEvent.attrValue;
      if (SANITIZE_NAMED_PROPS && (lcName === "id" || lcName === "name") && stringIndexOf(value, SANITIZE_NAMED_PROPS_PREFIX) !== 0) {
        _removeAttribute(name, currentNode, attr);
        value = SANITIZE_NAMED_PROPS_PREFIX + value;
        recreatedNamedProp = true;
      }
      if (_isUnsafeAttributeValue(name, value)) {
        _removeAttribute(name, currentNode, attr);
        continue;
      }
      if (hookEvent.forceKeepAttr) continue;
      if (!hookEvent.keepAttr) {
        _removeAttribute(name, currentNode, attr);
        continue;
      }
      if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)) {
        _removeAttribute(name, currentNode, attr);
        continue;
      }
      if (SAFE_FOR_TEMPLATES) value = _stripTemplateExpressions(value);
      if (!_isValidAttribute(lcTag, lcName, value)) {
        _removeAttribute(name, currentNode, attr);
        continue;
      }
      value = _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value);
      if (value !== initValue) {
        if (_setAttributeValue(currentNode, name, namespaceURI, value) && recreatedNamedProp) arrayPop(DOMPurify.removed);
      }
    }
    _executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
    _handleHookDetachedNode(currentNode, root);
  };
  const _sanitizeNode = function _sanitizeNode2(node, root) {
    _sanitizeElements(node, root);
    _sanitizeAttributes(node, root);
    if (_isDocumentFragment(node.content)) _sanitizeShadowDOM2(node.content);
  };
  const _sanitizeMirrorCopies = function _sanitizeMirrorCopies2(root) {
    var _root$querySelectorAl3;
    if (!ALLOWED_TAGS.selectedcontent && !extraTagCheck) return;
    const mirrors = (_root$querySelectorAl3 = root.querySelectorAll) === null || _root$querySelectorAl3 === void 0 ? void 0 : _root$querySelectorAl3.call(root, "selectedcontent");
    if (!mirrors || mirrors.length === 0) return;
    arrayForEach(arraySlice(mirrors), (mirror) => {
      const iterator = _createNodeIterator(mirror);
      let node = iterator.nextNode();
      while (node = iterator.nextNode()) _sanitizeNode(node, mirror);
    });
  };
  const _isSanitizedShadowRoot = function _isSanitizedShadowRoot2(shadowRoot) {
    return SANITIZED_SHADOW_ROOTS !== null && setHas(SANITIZED_SHADOW_ROOTS, shadowRoot);
  };
  const _sanitizeShadowDOM2 = function _sanitizeShadowDOM(fragment) {
    if (SANITIZED_SHADOW_ROOTS) setAdd(SANITIZED_SHADOW_ROOTS, fragment);
    let shadowNode = null;
    const shadowIterator = _createNodeIterator(fragment);
    _executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
    while (shadowNode = shadowIterator.nextNode()) {
      _executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
      _sanitizeNode(shadowNode, fragment);
      if (_readNodeType(shadowNode) === NODE_TYPE.element) {
        const innerSr = getShadowRoot(shadowNode);
        if (_isDocumentFragment(innerSr) && !_isSanitizedShadowRoot(innerSr)) {
          _sanitizeAttachedShadowRoots(innerSr);
          _sanitizeShadowDOM2(innerSr);
        }
      }
    }
    _sanitizeMirrorCopies(fragment);
    if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(fragment);
    _executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
  };
  const _sanitizeAttachedShadowRoots = function _sanitizeAttachedShadowRoots2(root) {
    const stack = [{
      node: root,
      shadow: null
    }];
    while (stack.length > 0) {
      const item = stack.pop();
      if (item.shadow) {
        if (!_isSanitizedShadowRoot(item.shadow)) _sanitizeShadowDOM2(item.shadow);
        continue;
      }
      const node = item.node;
      const isElement = _readNodeType(node) === NODE_TYPE.element;
      const childNodes = getChildNodes(node);
      if (childNodes) for (let i2 = childNodes.length - 1; i2 >= 0; --i2) stack.push({
        node: childNodes[i2],
        shadow: null
      });
      if (isElement) {
        const rootName = getNodeName ? getNodeName(node) : null;
        if (typeof rootName === "string" && transformCaseFunc(rootName) === "template") {
          const content = node.content;
          if (_isDocumentFragment(content)) stack.push({
            node: content,
            shadow: null
          });
        }
      }
      if (isElement) {
        const sr2 = getShadowRoot(node);
        if (_isDocumentFragment(sr2)) stack.push({
          node: null,
          shadow: sr2
        }, {
          node: sr2,
          shadow: null
        });
      }
    }
  };
  const _sanitize = function _sanitize2(dirty) {
    let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    let body = null;
    let importedNode = null;
    let currentNode = null;
    let returnNode = null;
    if (!dirty) dirty = "";
    if (typeof dirty !== "string" && !_isNode(dirty)) {
      dirty = stringifyValue(dirty);
      if (typeof dirty !== "string") throw typeErrorCreate("dirty is not a string, aborting");
    }
    if (!DOMPurify.isSupported) return dirty;
    if (SET_CONFIG) {
      ALLOWED_TAGS = SET_CONFIG_ALLOWED_TAGS;
      ALLOWED_ATTR = SET_CONFIG_ALLOWED_ATTR;
    } else _parseConfig(cfg);
    ACTIVE_CONFIG = CONFIG;
    DOMPurify.removed = [];
    const inPlace = IN_PLACE && typeof dirty !== "string" && _isNode(dirty);
    let inPlaceNodes = [];
    const outerTracking = inPlaceTree.saveTracking();
    SANITIZED_SHADOW_ROOTS = _isNode(dirty) ? setCreate() : null;
    if (inPlace) {
      inPlaceTree.neutralizePatchLinkage(dirty);
      inPlaceNodes = inPlaceTree.collectLiveNodes(dirty);
      const nn2 = _readNodeName(dirty);
      if (typeof nn2 === "string") {
        const tagName = transformCaseFunc(nn2);
        if (!ALLOWED_TAGS[tagName] || FORBID_TAGS[tagName]) {
          inPlaceTree.failClosed(dirty, inPlaceNodes);
          throw typeErrorCreate("root node is forbidden and cannot be sanitized in-place");
        }
      }
      if (_isClobbered(dirty)) {
        inPlaceTree.failClosed(dirty, inPlaceNodes);
        throw typeErrorCreate("root node is clobbered and cannot be sanitized in-place");
      }
      inPlaceTree.startTracking();
    } else if (_isNode(dirty)) {
      body = _initDocument("<!---->");
      const scratchDocument = body.ownerDocument;
      importedNode = scratchDocument.importNode(dirty, true);
      const isHtmlElement = importedNode.nodeType === NODE_TYPE.element && _readNamespaceURI(importedNode) === HTML_NAMESPACE;
      if (isHtmlElement && scratchDocument.body && importedNode.nodeName === "BODY") {
        scratchDocument.documentElement.replaceChild(importedNode, scratchDocument.body);
        body = importedNode;
      } else if (isHtmlElement && importedNode.nodeName === "HTML") {
        scratchDocument.replaceChild(importedNode, scratchDocument.documentElement);
        body = importedNode;
      } else body.appendChild(importedNode);
      _sanitizeAttachedShadowRoots(body);
    } else {
      if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && dirty.indexOf("<") === -1) return _signOutput(dirty);
      body = _initDocument(dirty);
      if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : "";
    }
    const walkRoot = inPlace ? dirty : body;
    let mirrorObserver = null;
    try {
      if (inPlace) {
        mirrorObserver = inPlaceTree.observeMirrorTargets(inPlaceNodes);
        _sanitizeAttachedShadowRoots(dirty);
      }
      const nodeIterator = _createNodeIterator(walkRoot);
      while (currentNode = nodeIterator.nextNode()) _sanitizeNode(currentNode, walkRoot);
      if (inPlace) inPlaceTree.sanitizeUnvisitedNodes(dirty, inPlaceNodes);
      else _sanitizeMirrorCopies(body);
    } catch (error) {
      if (inPlace) inPlaceTree.failClosed(dirty, inPlaceNodes);
      throw error;
    } finally {
      if (mirrorObserver) inPlaceTree.neutralizeMirrorCopies(mirrorObserver);
      inPlaceTree.restoreTracking(outerTracking);
    }
    if (inPlace) {
      if (inPlaceTree.neutralizeDiscarded(dirty, inPlaceNodes)) throw typeErrorCreate("a node selected for removal could not be safely returned; refusing to sanitize in place");
      if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(dirty);
      return dirty;
    }
    if (RETURN_DOM) {
      if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(body);
      if (RETURN_DOM_FRAGMENT) {
        returnNode = createDocumentFragment.call(body.ownerDocument);
        while (body.firstChild) returnNode.appendChild(body.firstChild);
      } else returnNode = body;
      if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode) returnNode = importNode.call(originalDocument, returnNode, true);
      return returnNode;
    }
    if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(body);
    let serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
    if (WHOLE_DOCUMENT && ALLOWED_TAGS["!doctype"] && body.ownerDocument && body.ownerDocument.doctype && body.ownerDocument.doctype.name && regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)) serializedHTML = "<!DOCTYPE " + body.ownerDocument.doctype.name + ">\n" + serializedHTML;
    return _signOutput(serializedHTML);
  };
  DOMPurify.sanitize = function(dirty) {
    let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const outerConfig = ACTIVE_CONFIG;
    const outerTags = ALLOWED_TAGS;
    const outerAttr = ALLOWED_ATTR;
    const outerRemoved = DOMPurify.removed;
    const outerShadowRoots = SANITIZED_SHADOW_ROOTS;
    ACTIVE_CONFIG = null;
    try {
      return _sanitize(dirty, cfg);
    } finally {
      ACTIVE_CONFIG = outerConfig;
      SANITIZED_SHADOW_ROOTS = outerShadowRoots;
      if (outerConfig) {
        if (!SET_CONFIG) _parseConfig(outerConfig);
        ALLOWED_TAGS = outerTags;
        ALLOWED_ATTR = outerAttr;
        DOMPurify.removed = outerRemoved;
      }
    }
  };
  DOMPurify.setConfig = function() {
    let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _parseConfig(cfg);
    SET_CONFIG = true;
    SET_CONFIG_ALLOWED_TAGS = ALLOWED_TAGS;
    SET_CONFIG_ALLOWED_ATTR = ALLOWED_ATTR;
  };
  DOMPurify.clearConfig = function() {
    CONFIG = null;
    SET_CONFIG = false;
    SET_CONFIG_ALLOWED_TAGS = null;
    SET_CONFIG_ALLOWED_ATTR = null;
    trustedTypesPolicy = defaultTrustedTypesPolicy;
    emptyHTML = "";
  };
  DOMPurify.isValidAttribute = function(tag, attr, value) {
    if (!CONFIG) _parseConfig({});
    const lcTag = transformCaseFunc(tag);
    const lcName = transformCaseFunc(attr);
    if (typeof value === "string" && (_isUnsafeAttributeValue(attr, value) || !ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value))) return false;
    return _isValidAttribute(lcTag, lcName, value);
  };
  DOMPurify.addHook = function(entryPoint, hookFunction) {
    if (typeof hookFunction !== "function") return;
    if (!objectHasOwnProperty(hooks, entryPoint)) return;
    arrayPush(hooks[entryPoint], hookFunction);
  };
  DOMPurify.removeHook = function(entryPoint, hookFunction) {
    if (!objectHasOwnProperty(hooks, entryPoint)) return;
    if (hookFunction !== void 0) {
      const index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
      return index === -1 ? void 0 : arraySplice(hooks[entryPoint], index, 1)[0];
    }
    return arrayPop(hooks[entryPoint]);
  };
  DOMPurify.removeHooks = function(entryPoint) {
    if (!objectHasOwnProperty(hooks, entryPoint)) return;
    hooks[entryPoint] = [];
  };
  DOMPurify.removeAllHooks = function() {
    hooks = _createHooksMap();
  };
  return DOMPurify;
}
var purify_default = createDOMPurify();

// www/js/app.js
var feedView = document.querySelector("#feed-view");
var feedButtons = document.querySelectorAll(".feed-tabs button");
var feedHeading = document.querySelector("#feed-heading");
var postsContainer = document.querySelector("#posts-container");
var feedStatus = document.querySelector("#feed-status");
var loadMoreButton = document.querySelector("#load-more");
var displayedPosts = /* @__PURE__ */ new Set();
var communityView = document.querySelector("#community-view");
var communityBack = document.querySelector("#community-back");
var communityTitle = document.querySelector("#community-title");
var communityDescription = document.querySelector("#community-description");
var communityPosts = document.querySelector("#community-posts");
var communityLoadMore = document.querySelector("#community-load-more");
var dataFeed = "all";
var nextPage = null;
var isLoading = false;
var currentController = null;
var selectedCommunity = null;
var feedScrollPosition = 0;
function renderMarkdown(container, markdown) {
  const spoilerPattern = /^::: spoiler[ \t]+(.+?)\r?\n([\s\S]*?)^:::[ \t]*$/gm;
  let html2 = "";
  let lastIndex = 0;
  for (const match of markdown.matchAll(spoilerPattern)) {
    html2 += $.parse(markdown.slice(lastIndex, match.index));
    const title = $.parseInline(match[1]);
    const content = $.parse(match[2]);
    html2 += `
      <details>
        <summary>${title}</summary>
        ${content}
      </details>
    `;
    lastIndex = match.index + match[0].length;
  }
  html2 += $.parse(markdown.slice(lastIndex));
  const safeHtml = purify_default.sanitize(html2);
  container.innerHTML = safeHtml;
}
function displayCommunity(community) {
  selectedCommunity = community;
  communityTitle.textContent = community.title;
  renderMarkdown(communityDescription, community.description || "");
  showCommunityView();
  const feedType = dataFeed[0].toUpperCase() + dataFeed.slice(1);
  loadPosts(feedType);
}
async function openCommunityByAddress(address) {
  const url = new URL("https://lemmy.world/api/v3/community");
  url.searchParams.set("name", address);
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Community lookup failed: " + response.status);
    }
    const data = await response.json();
    if (!data.community_view?.community) {
      throw new Error("Community not found.");
    }
    displayCommunity(data.community_view.community);
  } catch (error) {
    console.error("Failed to open community:", error);
    communityDescription.textContent = "Unable to load this community. Check your connection or community address.";
    showCommunityView();
  }
}
function showCommunityView() {
  feedView.hidden = true;
  communityView.hidden = false;
}
function showFeedView() {
  feedView.hidden = false;
  communityView.hidden = true;
}
function loadPosts(feedType, page = null) {
  if (isLoading && page) {
    return;
  }
  isLoading = true;
  const url = new URL("https://lemmy.world/api/v3/post/list");
  url.searchParams.set("type_", feedType);
  url.searchParams.set("sort", "Hot");
  url.searchParams.set("limit", "20");
  if (selectedCommunity) {
    url.searchParams.delete("type_");
    url.searchParams.set("community_id", selectedCommunity.id);
  } else {
    url.searchParams.delete("community_id");
    url.searchParams.set("type_", feedType);
  }
  if (page) {
    url.searchParams.set("page_cursor", page);
  }
  loadMoreButton.disabled = true;
  feedStatus.textContent = "Loading posts...";
  const controller = new AbortController();
  currentController = controller;
  fetch(url, { signal: controller.signal }).then(function(response) {
    if (!response.ok) {
      const error = new Error(response.status);
      error.name = "HttpError";
      throw error;
    }
    return response.json();
  }).then(function(data) {
    if (currentController !== controller) {
      return;
    }
    const targetContainer = selectedCommunity ? communityPosts : postsContainer;
    const targetLoadMore = selectedCommunity ? communityLoadMore : loadMoreButton;
    if (!page) {
      targetContainer.replaceChildren();
      displayedPosts.clear();
      nextPage = null;
    }
    nextPage = data.next_page;
    if (nextPage) {
      targetLoadMore.style.display = "block";
    } else {
      targetLoadMore.style.display = "none";
    }
    console.log("Saved cursor:", nextPage);
    feedStatus.textContent = "";
    if (!Array.isArray(data.posts)) {
      throw new Error("Invalid posts data");
    }
    if (data.posts.length === 0) {
      loadMoreButton.style.display = "none";
      feedStatus.textContent = "No posts found.";
      return;
    }
    data.posts.forEach(function(postItems) {
      if (!postItems.post || !postItems.creator || !postItems.community || !postItems.counts) {
        return;
      }
      if (!postItems.post.name || !postItems.post.ap_id || !postItems.creator.name || !postItems.community.title || typeof postItems.counts.score !== "number" || typeof postItems.counts.comments !== "number") {
        return;
      }
      console.log("Community:", postItems.community);
      let postUrl;
      try {
        postUrl = new URL(postItems.post.ap_id);
        if (postUrl.protocol !== "http:" && postUrl.protocol !== "https:") {
          return;
        }
      } catch {
        return;
      }
      const ap_id = postItems.post.ap_id;
      if (displayedPosts.has(ap_id)) {
        return;
      }
      displayedPosts.add(ap_id);
      console.log(
        "Instance:",
        postUrl.hostname,
        "| Is local:",
        postUrl.hostname === "lemmy.world"
      );
      const article = document.createElement("article");
      article.dataset.instance = postUrl.hostname;
      article.classList.add("post");
      const communityName = document.createElement("a");
      communityName.textContent = postItems.community.title;
      communityName.classList.add("community");
      communityName.href = postItems.community.actor_id;
      communityName.addEventListener("click", function(event) {
        event.preventDefault();
        const communityAddress = `${postItems.community.name}@${new URL(postItems.community.actor_id).hostname}`;
        const communityUrl = new URL(window.location.href);
        communityUrl.searchParams.set("community", communityAddress);
        window.history.pushState(
          { community: communityAddress },
          "",
          communityUrl
        );
        displayCommunity(postItems.community);
      });
      const title = document.createElement("h3");
      const titleLink = document.createElement("a");
      titleLink.textContent = postItems.post.name;
      titleLink.href = postItems.post.ap_id;
      titleLink.classList.add("heading");
      titleLink.target = "_blank";
      titleLink.rel = "noopener noreferrer";
      title.appendChild(titleLink);
      const author = document.createElement("p");
      author.textContent = postItems.creator.name;
      author.classList.add("post-meta");
      let publishedTime;
      if (!postItems.post.published) {
        publishedTime = "Date unavailable";
      } else {
        const publishedDate = new Date(postItems.post.published);
        if (Number.isNaN(publishedDate.getTime())) {
          publishedTime = "Date unavailable";
        } else {
          const elapsedTime = Date.now() - publishedDate.getTime();
          const elapsedMinutes = Math.floor(elapsedTime / 6e4);
          const elapsedHours = Math.floor(elapsedMinutes / 60);
          const elapsedDays = Math.floor(elapsedHours / 24);
          if (elapsedMinutes < 1) {
            publishedTime = "Just now";
          } else if (elapsedMinutes < 60) {
            if (elapsedMinutes === 1) {
              publishedTime = "1 minute ago";
            } else {
              publishedTime = elapsedMinutes + " minutes ago";
            }
          } else if (elapsedHours < 24) {
            if (elapsedHours === 1) {
              publishedTime = "1 hour ago";
            } else {
              publishedTime = elapsedHours + " hours ago";
            }
          } else {
            if (elapsedDays === 1) {
              publishedTime = "1 day ago";
            } else {
              publishedTime = elapsedDays + " days ago";
            }
          }
        }
      }
      const time = document.createElement("p");
      time.textContent = publishedTime;
      time.classList.add("post-meta");
      const statsContainer = document.createElement("div");
      const score = document.createElement("p");
      const comment = document.createElement("p");
      score.textContent = "Score: " + postItems.counts.score;
      comment.textContent = "Comments: " + postItems.counts.comments;
      statsContainer.classList.add("post-stats");
      article.appendChild(communityName);
      article.appendChild(title);
      if (postItems.post.thumbnail_url) {
        const image = document.createElement("img");
        image.src = postItems.post.thumbnail_url;
        article.appendChild(image);
      }
      const body = document.createElement("div");
      if (postItems.post.body) {
        renderMarkdown(body, postItems.post.body);
        if (postItems.post.body.length > 300) {
          const readMore = document.createElement("button");
          readMore.textContent = "Read more";
          readMore.addEventListener("click", function() {
            renderMarkdown(body, postItems.post.body);
            readMore.remove();
          });
          article.appendChild(body);
          article.appendChild(readMore);
        } else {
          article.appendChild(body);
        }
      }
      article.appendChild(author);
      article.appendChild(time);
      statsContainer.appendChild(score);
      statsContainer.appendChild(comment);
      article.appendChild(statsContainer);
      targetContainer.appendChild(article);
    });
  }).catch(function(error) {
    if (controller.signal.aborted || currentController !== controller) {
      return;
    }
    console.error("Failed to load posts:", error);
    if (error.name === "HttpError") {
      feedStatus.textContent = "Server error: " + error.message;
    } else {
      feedStatus.textContent = "Failed to load posts. Check your connection and try again.";
    }
  }).finally(function() {
    if (currentController === controller) {
      isLoading = false;
      loadMoreButton.disabled = false;
    }
  });
}
feedButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    if (currentController) {
      currentController.abort();
    }
    feedButtons.forEach(function(item) {
      item.classList.remove("active");
    });
    button.classList.add("active");
    dataFeed = button.textContent.toLowerCase();
    nextPage = null;
    loadPosts(button.textContent);
    feedHeading.textContent = button.textContent + " Posts";
  });
});
loadMoreButton.addEventListener("click", function() {
  if (nextPage) {
    loadPosts(dataFeed[0].toUpperCase() + dataFeed.slice(1), nextPage);
  }
});
communityBack.addEventListener("click", function() {
  const feedUrl = new URL(window.location.href);
  feedUrl.searchParams.delete("community");
  window.history.replaceState({}, "", feedUrl);
  selectedCommunity = null;
  showFeedView();
  const feedType = dataFeed[0].toUpperCase() + dataFeed.slice(1);
  loadPosts(feedType);
  window.scrollTo(0, feedScrollPosition);
});
window.addEventListener("popstate", function() {
  const address = new URLSearchParams(window.location.search).get("community");
  if (address) {
    openCommunityByAddress(address);
  } else {
    selectedCommunity = null;
    showFeedView();
    const feedType = dataFeed[0].toUpperCase() + dataFeed.slice(1);
    loadPosts(feedType);
  }
});
communityLoadMore.addEventListener("click", function() {
  if (nextPage && selectedCommunity) {
    loadPosts(dataFeed, nextPage);
  }
});
var initialCommunity = new URLSearchParams(window.location.search).get(
  "community"
);
if (initialCommunity) {
  openCommunityByAddress(initialCommunity);
} else {
  loadPosts("Local");
}
/*! Bundled license information:

dompurify/dist/purify.es.mjs:
  (*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE *)
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
