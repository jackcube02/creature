// 원문은 HTML에 그대로 작성. 줄바꿈을 유지하고 문자 종류만 자동으로 구분합니다.
const offsets = {
    '.': 'period', ',': 'comma', '?': 'question', '!': 'exclamation',
    ':': 'colon', ';': 'semicolon',
    '‘': 'quote', '’': 'quote', '“': 'quote', '”': 'quote', "'": 'quote', '"': 'quote',
    '《': 'book-bracket', '》': 'book-bracket', '〈': 'bracket', '〉': 'bracket',
    '(': 'bracket', ')': 'bracket', '[': 'bracket', ']': 'bracket',
    '{': 'bracket', '}': 'bracket', '「': 'bracket', '」': 'bracket',
    '『': 'bracket', '』': 'bracket',
    '-': 'dash', '–': 'dash', '—': 'dash', '…': 'ellipsis', '×': 'multiply'
};

function characterType(character){
    if (/\p{Script=Hangul}|\s/u.test(character)) return '';
    if (/\p{Number}/u.test(character)) return 'number';
    if (/\p{Punctuation}/u.test(character)) return 'punctuation';
    if (/\p{Symbol}/u.test(character)) return 'symbol';
    return 'english';
}

document.querySelectorAll('#caption, #caption-title').forEach((caption) => {
    // 태그 안쪽의 첫/끝 빈 줄과 코드 들여쓰기만 제거합니다.
    const walker = document.createTreeWalker(caption, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach((node, index) => {
        let text = node.textContent.replace(/\r\n?/g, '\n').replace(/\n[\t ]+/g, '\n');
        if (index === 0) text = text.trimStart();
        if (index === nodes.length - 1) text = text.trimEnd();
        const fragment = document.createDocumentFragment();
        let previousKey = null;
        let previousNode = null;

        for (const character of text){
            const type = characterType(character);
            const offset = offsets[character];
            const key = `${type}:${offset || ''}`;
            // 영단어와 연속 숫자는 한 덩어리로 유지해 자간과 줄바꿈을 보존합니다.
            if (key === previousKey){
                previousNode.textContent += character;
                continue;
            }
            const part = type ? document.createElement('span') : document.createTextNode('');
            if (type) part.className = type;
            if (offset) part.style.setProperty('--offset', `var(--${offset}-y)`);
            part.textContent = character;
            fragment.append(part);
            previousKey = key;
            previousNode = part;
        }
        node.replaceWith(fragment);
    });
});
