// Read the labels from parsed JSON, but copy retained items from the source:
// integers such as author_user_id may exceed JavaScript's exact integer range.
function isSameShot(item) {
  return item?.anchor_info?.title_tag === '拍同款' ||
    item?.common_anchor?.basic_info?.title?.content === '拍同款' ||
    item?.image_ins_creation_info?.button === '拍同款';
}

// The caller has validated the JSON. Find the next delimiter at this depth,
// skipping quoted strings, escaped quotes and nested arrays/objects.
function nextDelimiter(text, i, delimiters) {
  let depth = 0, quoted = false;
  for (; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '\\') i++;
      else if (c === '"') quoted = false;
    } else if (depth === 0 && delimiters.includes(c)) return i;
    else if (c === '"') quoted = true;
    else if (c === '[' || c === '{') depth++;
    else if (c === ']' || c === '}') depth--;
  }
  throw new Error('Missing delimiter');
}

function filterProfile(text) {
  const items = JSON.parse(text)?.aweme_list;
  if (!Array.isArray(items) || !items.some(isSameShot)) return text;
  let pos = text.indexOf('{') + 1;
  for (;;) {
    const colon = nextDelimiter(text, pos, ':');
    if (JSON.parse(text.slice(pos, colon)) === 'aweme_list') {
      const start = text.indexOf('[', colon + 1) + 1, keep = [];
      pos = start;
      for (const item of items) {
        const end = nextDelimiter(text, pos, ',]');
        if (!isSameShot(item)) keep.push(text.slice(pos, end));
        pos = end + 1;
      }
      return text.slice(0, start) + keep.join(',') + text.slice(pos - 1);
    }
    pos = nextDelimiter(text, colon + 1, ',}') + 1;
  }
}

if (typeof module !== 'undefined') module.exports = {filterProfile};
if (typeof $done !== 'undefined') {
  try {
    const body = filterProfile($response.body);
    $done(body === $response.body ? {} : {body});
  } catch (_) { $done({}); }
}
