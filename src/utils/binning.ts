import { evaluateFormula } from "./evaluateFormula";

export type BinType = {id: number; name: string; formula: string; color: string};

export function getBin(cellData: Map<string, number>, bins: BinType[]): { name: string; color: string } {
    const foundBin = bins.find(bin => {
        try {
            return evaluateFormula(bin.formula, cellData);
        } catch (err: any) {
            console.warn(`Bin ${bin.name} with formula ${bin.formula} error: ${err.message}`);
            return false;
        }
    });

    if (foundBin) {
        return { name: foundBin.name, color: foundBin.color || "#000000" };
    }

    return { name: "", color: "#000000" };
}
