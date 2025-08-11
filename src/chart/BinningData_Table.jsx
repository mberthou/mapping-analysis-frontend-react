import React, { useState } from "react";

const BinningData_Table = ({ onApply }) => {
  const [visible, setVisible] = useState(false);
  const [bins, setBins] = useState([
    {
      id: 1,
      name: "Good",
      formula: "1.0 < Vf < 1.3 and Ir <= 1e-6",
      color: "#00AA00",
    },
    { id: 2, name: "HighVbr", formula: "Vb > 1200", color: "#0000FF" },
  ]);
  const [errors, setErrors] = useState({});

  const handleChange = (id, field, value) => {
    setBins(bins.map((b) => (b.id === id ? { ...b, [field]: value } : b)));
  };

  const addBin = () => {
    if (bins.length < 10) {
      setBins([
        ...bins,
        { id: Date.now(), name: "", formula: "", color: "#000000" },
      ]);
    }
  };

  const deleteBin = (id) => {
    if (bins.length > 2) {
      setBins(bins.filter((b) => b.id !== id));
    }
  };

  const validateBins = () => {
    const newErrors = {};
    bins.forEach((b, idx) => {
      if (!b.name.trim()) {
        newErrors[b.id] = "Name required";
      } else if (b.name.length > 50) {
        newErrors[b.id] = "Name too long";
      } else if (!b.formula.trim()) {
        newErrors[b.id] = "Formula required";
      } else if (b.formula.length > 255) {
        newErrors[b.id] = "Formula too long";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const applyBins = () => {
    if (validateBins()) {
      onApply(bins); // Pass bins up to parent to run classification
      setVisible(false);
    }
  };

  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Close Binning Editor" : "⚙️ Edit Binning"}
      </button>

      {visible && (
        <div className="binning-editor">
          <table>
            <thead>
              <tr>
                <th>Bin Name</th>
                <th>Formula</th>
                <th>Color</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {bins.map((bin) => (
                <tr key={bin.id}>
                  <td>
                    <input
                      type="text"
                      value={bin.name}
                      onChange={(e) =>
                        handleChange(bin.id, "name", e.target.value)
                      }
                      maxLength={50}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={bin.formula}
                      onChange={(e) =>
                        handleChange(bin.id, "formula", e.target.value)
                      }
                      maxLength={255}
                    />
                  </td>
                  <td>
                    <input
                      type="color"
                      value={bin.color}
                      onChange={(e) =>
                        handleChange(bin.id, "color", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <button onClick={() => deleteBin(bin.id)}>🗑</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: "0.5em" }}>
            <button onClick={addBin} disabled={bins.length >= 10}>
              ➕ Add Bin
            </button>
            <button onClick={applyBins}>Apply</button>
          </div>

          {Object.keys(errors).length > 0 && (
            <div className="errors">
              {bins.map(
                (b) =>
                  errors[b.id] && (
                    <div key={b.id} style={{ color: "red" }}>
                      Bin {b.name || "(unnamed)"}: {errors[b.id]}
                    </div>
                  )
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BinningData_Table;
