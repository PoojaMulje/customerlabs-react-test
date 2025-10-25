import React, { useState } from "react";

const allOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

function Popup({ onClose }) {
  const [segmentName, setSegmentName] = useState("");
  
  const [schemas, setSchemas] = useState([]);
  const [selected, setSelected] = useState("");

  const addSchema = () => {
    if (selected && !schemas.includes(selected)) {
      setSchemas((prev) => [...prev, selected]);
      setSelected("");
    }
  };

  const handleSave = () => {
    const payload = {
      segment_name: segmentName,
      schema: schemas.map((s) => {
        const found = allOptions.find((o) => o.value === s);
        return { [found.value]: found.label };
      }),
    };


    fetch("https://webhook.site/51f68cb8-f291-46f1-82cb-816a029aa3c9", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch((err) => {
      console.error("Send failed:", err);
    });

    alert("Segment saved!");
    onClose();
  };

  
  const availableOptions = allOptions.filter((o) => !schemas.includes(o.value));

  const updateSchemaAt = (index, newValue) => {
    setSchemas((prev) => {
      const copy = [...prev];
      copy[index] = newValue;
      return copy;
    });
  };


  const removeSchemaAt = (index) => {
    setSchemas((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.3)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "white",
          padding: 20,
          borderRadius: 10,
          width: 360,
          boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
        }}
      >
        <h3 style={{ marginTop: 0 }}>Save Segment</h3>

        <input
          type="text"
          placeholder="Enter segment name"
          value={segmentName}
          onChange={(e) => setSegmentName(e.target.value)}
          style={{
            width: "100%",
            padding: 8,
            marginBottom: 12,
            borderRadius: 6,
            border: "1px solid #ccc",
          }}
        />

        <div
          style={{
            background: "#cce6ff",
            padding: 12,
            borderRadius: 8,
          }}
        >
          <p style={{ margin: "0 0 8px 0" }}>Add schema to segment</p>

          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 6,
              border: "1px solid #bbb",
            }}
          >
            <option value="">Select schema</option>
            {availableOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button
              onClick={addSchema}
              style={{
                background: "none",
                border: "none",
                color: "#007bff",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              + Add new schema
            </button>
          </div>

          {}
          <div style={{ marginTop: 12 }}>
            {schemas.map((value, idx) => (
              <div
                key={idx} 
                style={{ display: "flex", gap: 8, marginTop: 8, alignItems: "center" }}
              >
                <select
                  value={value}
                  onChange={(e) => updateSchemaAt(idx, e.target.value)}
                  style={{
                    flex: 1,
                    padding: 8,
                    borderRadius: 6,
                    border: "1px solid #bbb",
                  }}
                >
                  {}
                  {allOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                {}
                <button
                  onClick={() => removeSchemaAt(idx)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#c00",
                    cursor: "pointer",
                  }}
                  title="Remove"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 }}>
          <button
            onClick={handleSave}
            style={{
              backgroundColor: "#007bff",
              color: "#fff",
              padding: "8px 12px",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            Save the Segment
          </button>

          <button
            onClick={onClose}
            style={{
              backgroundColor: "#777",
              color: "#fff",
              padding: "8px 12px",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default Popup;
