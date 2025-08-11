import BinningData_Table from "../chart/BinningData_Table";
import { evaluateFormula } from "../utils/evaluateFormula";
import mappingData from "../resources/mapping1_10x10.json";
import React, { useState } from "react";

const Play = () => {
  const [mapping, setMapping] = useState(mappingData);

  const applyBinning = (bins) => {
    const updated = { ...mapping };
    const sites = updated.Content?.sites || [];

    for (let x = 0; x < sites.length; x++) {
      for (let y = 0; y < sites[x].length; y++) {
        const site = sites[x][y];
        site.subsites.forEach((dev) => {
          if (dev.sel === 1) {
            let assigned = false;
            for (const bin of bins) {
              try {
                if (evaluateFormula(bin.formula, dev)) {
                  dev.bin = bin.name;
                  dev.bin_color = bin.color || "#000000";
                  assigned = true;
                  break;
                }
              } catch (err) {
                console.warn(`Bin ${bin.name} error: ${err.message}`);
              }
            }
            if (!assigned) {
              dev.bin = null;
              dev.bin_color = "#000000";
            }
          }
        });
      }
    }
    setMapping(updated);
  };

  return (
    <div>
      <BinningData_Table onApply={applyBinning} />
      {/* You can pass mapping to your wafer/heatmap view here */}
    </div>
  );
};

export default Play;
