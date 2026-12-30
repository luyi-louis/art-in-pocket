# Translating Art in Pocket

English is the language of the application and the key of every text. A translation is one more file, `src/language-<code>.js`; nothing else changes. There is no translation yet, and no button to choose a language. The method is that of [Mordicus](https://github.com/luyi-louis/mordicus).

## What is ready
- **One way through**: every text shown goes through `say()` or `many()` (`src/say.js`). A whole sentence, never two halves put together: another language has another order. What varies has a name: `say("Saved in {folder}.", { folder })`.
- **Numbers**: `many()` takes the form the language asks for (two in English, six in Arabic).
- **Direction**: Arabic, Hebrew, Persian and Urdu are read from the right. The style sheet says start and end, never left and right.
- **What the reader has kept** does not depend on the language: figures and families are known by their identifiers and their English.
- **No translation for a text**: the English is shown.

## Translating
1. `node --expose-internals tools/translation.mjs list` writes `build/translation/texts.jsonl`: one text a line, about 1,100, 93,000 signs. Each line: `id`, `kind` (interface, plural, name, content), `en`, `where`, `marks`.
2. Values to fill in are replaced by `⟦1⟧`, `⟦2⟧`…: the translator cannot break them. `marks` says what they are.
3. Give back a file of the same kind: `{"id": "…", "to": "…"}`, with the same marks, in the order the language wants. For a `plural`: `"to": {"one": "…", "other": "…"}`, with the forms of that language.
4. `node --expose-internals tools/translation.mjs pack fr Français translation.jsonl` checks it and writes `src/language-fr.js`. A mark lost, a tag added, a form missing: the text stays in English and the line is listed.
5. To see it: `store.set("language", "fr")` in the console of the page, then reload.

An English sentence rewritten gets another `id`: its old translation is no longer used, and it comes back in the list.

## Left for that day
- A choice of language on the About screen (key `language`).
- The typeface: CMU Bright has neither Arabic nor Chinese.
- Titles of articles, names of works and licences stay as they are.

## Test
`node --expose-internals tests/check-language.cjs` opens every screen in an invented language, read from the right, where each text is framed: a text without a frame cannot be translated. To be run after any text is added.
