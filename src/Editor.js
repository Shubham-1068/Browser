import MonacoEditor from "@monaco-editor/react";
export default function Editor({ code, setCode }) {
  return (
    <MonacoEditor
      height="90vh"
      defaultLanguage="javascript"
      defaultValue="// Start coding!"
      value={code}
      onChange={setCode}
    />
  );
}
