import React, { useMemo } from "react";
import { createEditor } from "slate";
import { Slate, Editable, withReact } from "slate-react";

const EditorComponent = ({ value, onChange }) => {
  const editor = useMemo(() => withReact(createEditor()), []);

  return (
    <Slate editor={editor} value={value} onChange={onChange}>
      <Editable
        placeholder="Type your document content..."
        style={{
          minHeight: "200px",
          border: "1px solid #ccc",
          padding: "10px",
        }}
      />
    </Slate>
  );
};

export default EditorComponent;
