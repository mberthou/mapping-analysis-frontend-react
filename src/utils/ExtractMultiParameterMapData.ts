import { ParameterMapData } from "../types/ParameterMapData"
import { MappingData } from "../types/mappingdata"

export const ExtractMultiParameterMapData = ( 
        mappingData: MappingData | undefined,
        selectedSites:Array<string>,
        selectedSubsites:Array<string>) : 
        ParameterMapData => {
    const data : ParameterMapData = new Map();
    console.debug("Extracting multi-parameter map data for sites:", selectedSites, "and subsites:", selectedSubsites);
      
    if(!mappingData)
    {
        console.debug("empty mapping data");
        return data;
    }

    const nCol : number = mappingData.Content.NOSitesX;
    const nRow : number = mappingData.Content.NOSitesY;
    const x0 : number = mappingData.Content.SiteX0;
    const y0 : number= mappingData.Content.SiteY0;
    const sites = mappingData.Content.sites;

    console.debug(`Mapping data has ${nCol} columns and ${nRow} rows starting at (${x0}, ${y0})`);

    const compute_average = (array: number[]) => array.reduce((a, b) => a + b) / array.length;
    const subsiteFieldsInfo = new Set<string>(["name", "x", "y", "w", "h", "sel"]);

    for (let x = 0; x < nCol; x++) 
    {
        data.set(x+x0, new Map());
        for (let y = 0; y < nRow; y++) 
        {
            data.get(x + x0)?.set(y+y0, new Map());
            const site = sites[y][x];
            if(!selectedSites.some( e => e === site.name))
            {
                continue;
            }

            // get all values for selected subsites
            // parameter, subsite_name -> value
            const extractedValues : Map<string, number[]> = new Map();
            for(const subsite of site.subsites)
            {
                if(!selectedSubsites.some( e => e === subsite.name))
                {
                    continue;
                }

                const parameters = (Object.keys(subsite).filter(key => !subsiteFieldsInfo.has(key)));
                for(const parameter of parameters)
                {   
                    if(!extractedValues.has(parameter))
                    {
                       extractedValues.set(parameter, []);
                    }

                    extractedValues.get(parameter)?.push((subsite as any)[parameter]);
                }
            }
            
            // for each parameter compute average over all values of site
            for(const entry of extractedValues.entries())
            {                
                const average = compute_average(entry[1]);
                data.get(x + x0)?.get(y+y0)?.set(entry[0], average);
            }
        }
    }

    return data;
}