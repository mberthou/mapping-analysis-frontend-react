import React, { useState } from "react";

export type BinType = {id: number; name: string; formula: string; color: string};

export default function BinningData_Table( {iBins} ) {
  const [bins, setBins] = useState(iBins);

  const handleChange = (id: number, field: string, value: string) => {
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

  const deleteBin = (id: number) => {
    if (bins.length > 2) {
      setBins(bins.filter((b) => b.id !== id));
    }
  };

  const applyBins = () => {
    iBins = bins;
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <div className="flex items-center mb-4">
        <input
          type="text"
          placeholder="Binning Name"
          className="border rounded px-3 py-2 w-1/3 mr-4"
        />
        <button
          onClick={applyBins}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          ⟳ Apply Binning
        </button>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-blue-500 text-white">
            <th className="p-2 text-left">Bin Name (max 50)</th>
            <th className="p-2 text-left">Formula (max 255)</th>
            <th className="p-2 text-left">Color</th>
            <th className="p-2"></th>
          </tr>
        </thead>
        <tbody>
          {bins.map((bin) => (
            <tr key={bin.id} className="border-b">
              <td className="p-2">
                <input
                  type="text"
                  value={bin.name}
                  onChange={(e) => handleChange(bin.id, "name", e.target.value)}
                  maxLength={50}
                  className="border rounded px-2 py-1 w-full"
                />
              </td>
              <td className="p-2">
                <input
                  type="text"
                  value={bin.formula}
                  onChange={(e) =>
                    handleChange(bin.id, "formula", e.target.value)
                  }
                  maxLength={255}
                  className="border rounded px-2 py-1 w-full"
                />
              </td>
              <td className="p-2">
                <input
                  type="color"
                  value={bin.color}
                  onChange={(e) =>
                    handleChange(bin.id, "color", e.target.value)
                  }
                  className="w-10 h-10 p-0 border-none cursor-pointer"
                />
              </td>
              <td className="p-2">
                <button
                  onClick={() => deleteBin(bin.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  🗑 Delete
                </button>
              </td>
            </tr>
          ))}

          <tr>
            <td className="p-2">
              <input
                type="text"
                placeholder="Text"
                className="border rounded px-2 py-1 w-full"
              />
            </td>
            <td className="p-2">
              <input
                type="text"
                placeholder="Text"
                className="border rounded px-2 py-1 w-full"
              />
            </td>
            <td className="p-2">
              <input
                type="color"
                defaultValue="#000000"
                className="w-10 h-10 p-0 border-none cursor-pointer"
              />
            </td>
            <td className="p-2">
              <button
                onClick={addBin}
                disabled={bins.length >= 10}
                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
              >
                ➕ Create
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
