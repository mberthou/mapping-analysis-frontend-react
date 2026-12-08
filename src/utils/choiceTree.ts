import { MappingData } from "../types/mappingdata";

export const getChoiceTree = (mappingData: MappingData) => {
    if (!mappingData) return new Map<string, Map<string, string[]>>();

    const basicSubsiteFields = new Set(["name", "x", "y", "w", "h", "sel"]);
    const choiceTree = new Map<string, Map<string, string[]>>();

    const getOrCreateMap = <K, V>(map: Map<K, V>, key: K, defaultValue: () => V): V => {
      if (!map.has(key)) {
        map.set(key, defaultValue());
      }
      return map.get(key)!;
    };

    for (const rowOfSites of mappingData.Content.sites) {
      for (const site of rowOfSites) {
        const siteChoice = getOrCreateMap(choiceTree, site.name, () => new Map<string, string[]>());
        
        for (const subsite of site.subsites) {
          const subsiteChoice = getOrCreateMap(siteChoice, subsite.name, () => []);
          
          Object.keys(subsite)
            .filter(field => !basicSubsiteFields.has(field) && !subsiteChoice.includes(field))
            .forEach(field => subsiteChoice.push(field));
        }
      }
    }

    return choiceTree;
  };