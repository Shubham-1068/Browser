import React, { useState, useRef } from "react";
import MonacoEditor from "@monaco-editor/react";
import MenuItem from "./MenuItem";

function App() {
  const [code, setCode] = useState("// Start coding...");
  const editorRef = useRef(null);
  const [isMinimapEnabled, setIsMinimapEnabled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  function handleEditorDidMount(editor, monaco) {
    editorRef.current = editor;
  }

  const handleEditorChange = (value) => {
    setCode(value);
  };

  const handleNewFile = () => {
    setCode("");
  };

  const handleOpenFile = async () => {
    const result = await window.electron.ipcRenderer.invoke('open-file');
    if (result && result.content) {
      setCode(result.content);
    }
  };

  const handleSaveFile = async () => {
    await window.electron.ipcRenderer.invoke('save-file', code);
  };

  const handleUndo = () => {
    editorRef.current?.trigger('undo', 'undo', null);
  };

  const handleRedo = () => {
    editorRef.current?.trigger('redo', 'redo', null);
  };

  const handleCut = () => {
    editorRef.current?.trigger('cut', 'editor.action.clipboardCutAction', null);
  };

  const handleCopy = () => {
    editorRef.current?.trigger('copy', 'editor.action.clipboardCopyAction', null);
  };

  const handlePaste = () => {
    editorRef.current?.trigger('paste', 'editor.action.clipboardPasteAction', null);
  };

  const handleToggleMinimap = () => {
    setIsMinimapEnabled(prev => !prev);
  };

  const handleSelectAll = () => {
    editorRef.current?.trigger('selectAll', 'editor.action.selectAll', null);
  };

  const handleAbout = () => {
    alert("Code Editor v1.0\nBuilt with Electron, React, and Monaco Editor.");
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <header style={{
        backgroundColor: "#282c34",
        padding: "5px 10px",
        color: "#cccccc",
        fontSize: "0.85rem",
        display: "flex",
        alignItems: "center",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)"
      }}>
        <span style={{ marginRight: "15px", fontWeight: "bold", color: "#007acc" }}>&#9733; Code Editor</span>
        <span style={{ marginRight: "15px", cursor: "pointer" }} onClick={handleNewFile}>File</span>
        <span style={{ marginRight: "15px", cursor: "pointer" }} onClick={handleOpenFile}>Open File</span>
        <span style={{ marginRight: "15px", cursor: "pointer" }} onClick={handleSaveFile}>Save File</span>
        <MenuItem label="Edit" menuName="edit" openMenu={openMenu} setOpenMenu={setOpenMenu}>
          <div style={{ padding: "5px", cursor: "pointer" }} onClick={handleUndo}>Undo</div>
          <div style={{ padding: "5px", cursor: "pointer" }} onClick={handleRedo}>Redo</div>
          <div style={{ padding: "5px", cursor: "pointer" }} onClick={handleCut}>Cut</div>
          <div style={{ padding: "5px", cursor: "pointer" }} onClick={handleCopy}>Copy</div>
          <div style={{ padding: "5px", cursor: "pointer" }} onClick={handlePaste}>Paste</div>
        </MenuItem>
        <MenuItem label="Selection" menuName="selection" openMenu={openMenu} setOpenMenu={setOpenMenu}>
          <div style={{ padding: "5px", cursor: "pointer" }} onClick={handleSelectAll}>Select All</div>
        </MenuItem>
        <MenuItem label="View" menuName="view" openMenu={openMenu} setOpenMenu={setOpenMenu}>
          <div style={{ padding: "5px", cursor: "pointer" }} onClick={handleToggleMinimap}>Toggle Minimap</div>
        </MenuItem>
        <MenuItem label="Go" menuName="go" openMenu={openMenu} setOpenMenu={setOpenMenu}>
          <div style={{ padding: "5px", cursor: "pointer" }}>Go to Line/Column... (Placeholder)</div>
        </MenuItem>
        <MenuItem label="Run" menuName="run" openMenu={openMenu} setOpenMenu={setOpenMenu}>
          <div style={{ padding: "5px", cursor: "pointer" }}>Start Debugging (Placeholder)</div>
          <div style={{ padding: "5px", cursor: "pointer" }}>Run Without Debugging (Placeholder)</div>
        </MenuItem>
        <MenuItem label="Terminal" menuName="terminal" openMenu={openMenu} setOpenMenu={setOpenMenu}>
          <div style={{ padding: "5px", cursor: "pointer" }}>New Terminal (Placeholder)</div>
        </MenuItem>
        <MenuItem label="Help" menuName="help" openMenu={openMenu} setOpenMenu={setOpenMenu}>
          <div style={{ padding: "5px", cursor: "pointer" }} onClick={handleAbout}>About</div>
        </MenuItem>
        <div style={{ marginLeft: "auto", display: "flex" }}>
          <span
            style={{
              padding: "0 10px",
              cursor: "pointer",
              "&:hover": { backgroundColor: "#3c3c3c" },
            }}
            onClick={() => window.electron.ipcRenderer.invoke('minimize-window')}
          >
            &#x2014;
          </span>
          <span
            style={{
              padding: "0 10px",
              cursor: "pointer",
              "&:hover": { backgroundColor: "#3c3c3c" },
            }}
            onClick={() => window.electron.ipcRenderer.invoke('close-window')}
          >
            &#x2715;
          </span>
        </div>
      </header>
      
      <main style={{ flexGrow: 1 }}>
        <MonacoEditor
          height="100%"
          defaultLanguage="javascript"
          theme="vs-dark"
          value={code}
          onChange={handleEditorChange}
          onMount={handleEditorDidMount}
          options={{
            automaticLayout: true,
            minimap: { enabled: isMinimapEnabled },
          }}
        />
      </main>
    </div>
  );
}

export default App;
