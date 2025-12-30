import React, { useMemo } from "react";
import { createEditor } from "slate";
import { Slate, Editable, withReact } from "slate-react";
import { withHistory } from "slate-history";

const SlateEditor = ({ value, onChange, readOnly }) => {
  const editor = useMemo(
    () => withHistory(withReact(createEditor())),
    []
  );

  return (
    <div
      style={{
        border: "1px solid #cbd5e1",
        borderRadius: "8px",
        padding: "12px",
        minHeight: "160px",
        background: readOnly ? "#f8fafc" : "#fff",
      }}
    >
      <Slate editor={editor} value={value} onChange={onChange}>
        <Editable
          readOnly={readOnly}
          placeholder="Start typing your document..."
          style={{ fontSize: "16px" }}
        />
      </Slate>
    </div>
  );
};

export default SlateEditor;
