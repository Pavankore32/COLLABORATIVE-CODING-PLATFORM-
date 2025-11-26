export default function setupInlineCompletions(editor, monaco) {
  monaco.languages.registerInlineCompletionsProvider("javascript", {
    async provideInlineCompletions(model, position) {
      const code = model.getValue();
      const cursorLine = position.lineNumber - 1;

      const res = await fetch("http://localhost:3001/api/ai/completion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, cursorLine, filename: "index.js" })
      });

      const { suggestion } = await res.json();
      if (!suggestion) return { items: [] };

      return {
        items: [
          {
            insertText: suggestion,
            range: new monaco.Range(
              position.lineNumber,
              position.column,
              position.lineNumber,
              position.column
            )
          }
        ]
      };
    },
    freeInlineCompletions() {}
  });

  editor.updateOptions({ inlineSuggest: { enabled: true } });
}
