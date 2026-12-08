import { FC, useState } from "react";
import BinningData_Table from "../chart/BinningData_Table";
import { evaluateFormula } from "../utils/evaluateFormula";
import mappingData from "../resources/mapping1_10x10.json";

interface BinDefinition {
  name: string;
  formula: string;
  color?: string;
}

interface Device {
  sel: number;
  bin?: string | null;
  bin_color: string;
  [key: string]: any;
}

interface Site {
  subsites: Device[];
}

interface MappingContent {
  sites: Site[][];
  [key: string]: any;
}

interface MappingState {
  Content?: MappingContent;
  [key: string]: any;
}

const Play: FC = () => {
  const [mapping, setMapping] = useState<MappingState>(mappingData);

  const applyBinning = (bins: BinDefinition[]): void => {
    const updated = { ...mapping };
    const sites = updated.Content?.sites || [];

    for (let x = 0; x < sites.length; x++) {
      for (let y = 0; y < sites[x].length; y++) {
        const site = sites[x][y];
        site.subsites.forEach((dev: Device) => {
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
                console.warn(
                  `Bin ${bin.name} error: ${err instanceof Error ? err.message : String(err)}`
                );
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
