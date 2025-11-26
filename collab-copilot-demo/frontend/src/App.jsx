import { useState } from "react";
import Editor from "@monaco-editor/react";
import ChatPanel from "./ChatPanel";
import setupInlineCompletions from "./editorSetup";

export default function App() {
  const [code, setCode] = useState("// Start coding here...\n");

  function handleEditorDidMount(editor, monaco) {
    setupInlineCompletions(editor, monaco);
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ flex: 2 }}>
        <Editor
          height="100%"
          language="javascript"
          value={code}
          onChange={(v) => setCode(v || "")}
          onMount={handleEditorDidMount}
          options={{ inlineSuggest: { enabled: true } }}
        />
      </div>
      <div style={{ flex: 1 }}>
        <ChatPanel code={code} />
      </div>
    </div>
  );
}
