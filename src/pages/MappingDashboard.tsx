import { FC, useState, useEffect } from "react";
import {MappingData} from '../types/mappingdata'
import { getMappingData } from "../services/apiMappingData";
import MultiSelector from "../components/MultiSelector";
import { D3Barplot } from "../chart/D3Barplot";
import { ExtractAllHeatmapData } from "../utils/ExtractMappingHeatMapData";
import { Heatmap } from "../chart/HeatMap";
import { MultiParameterMap } from "../chart/MultiParameterMap";
import { SingleParameterMapData, SingleParameterBarChartData } from "../types/singleParameterMapData";
import { ParameterMapData } from "../types/ParameterMapData";
import { ExtractMultiParameterMapData } from "../utils/ExtractMultiParameterMapData";
import { getChoiceTree } from "../utils/choiceTree";
import { useSample } from "../utils/SampleContext";

const MappingDashboard: FC = () => {
  const { selectedProductId, selectedSampleId, selectedMeasurementId } = useSample();
  
  const [isLoading, setIsLoading] = useState(false);
  const [mappingData, setMappingData] = useState<MappingData>();
  
  const [choiceTree, setChoiceTree] = useState<Map<string, Map<string, string[]>>>(new Map())

  const [siteChoices, setSiteChoices] = useState<string[]>([]);
  const [selectedSites, setSelectedSites] = useState<string[]>([]);
  
  const [subsiteChoices, setSubsiteChoices] = useState<string[]>([]);
  const [selectedSubsites, setSelectedSubsites] = useState<string[]>([]);
  
  const [parameterChoices, setParameterChoices] = useState<string[]>([]);
  const [selectedParameters, setSelectedParameters] = useState<string[]>([]);

  const [parameterValuesToShow, setParameterValuesToShow] = useState<Map<string,number[]>>( new Map() );
  const [allBarChartData, setAllBarChartData] = useState<Map<string,SingleParameterBarChartData>>(new Map());
  const [allHeatMapData, setAllHeatMapData] = useState<Map<string,SingleParameterMapData>>(new Map());
  const [allParameterMapData, setParameterMapData] = useState<ParameterMapData>(new Map());
    
  // reset all heatMapData
  useEffect( () => {
    console.info("reset all heatMapData");
    if(!mappingData || selectedSites.length < 1 || selectedSubsites.length < 1 || selectedParameters.length < 1 )
    {
      setAllHeatMapData(new Map());
      console.log("heat map data: empty");
      return;
    }

    setAllHeatMapData(
      ExtractAllHeatmapData(mappingData, selectedSites, selectedSubsites, selectedParameters)
    );

    console.log("heat map data:");
    console.log(allHeatMapData);
  }, [selectedParameters] );


  const loadData = async (productId? : string, sampleId?: string, measurementId?: string) => {
    setIsLoading(true);
    try 
    {
      console.log("loading mapping data");
      const data = await getMappingData(productId, sampleId, measurementId);
      setMappingData(data);
      console.log("mapping data loaded");
    }
    catch (err: any) 
    {
      console.error(err.message);
    }

    setIsLoading(false);
  };

  // loading mapping data on page load
  useEffect(() => {
    loadData();
  }, []);

  // Handle sample selection changes
  useEffect(() => {
    if (selectedProductId || selectedSampleId || selectedMeasurementId) {
      console.log("Sample selection changed:", {
        productId: selectedProductId,
        sampleId: selectedSampleId,
        measurementId: selectedMeasurementId,
      });
      // TODO: Use these values to filter/load data specific to the selected sample
      // For example, you could:
      // 1. Filter mappingData based on these selections
      // 2. Load additional data from an API endpoint
      // 3. Update state to reflect the selected sample's data
      loadData(selectedProductId, selectedSampleId, selectedMeasurementId);
    }
  }, [selectedProductId, selectedSampleId, selectedMeasurementId]);

  

  // extracting site/subsite/parameter choices available in mapping data 
  useEffect(() => {
    try 
    {
      setChoiceTree(getChoiceTree(mappingData!));
    }
    catch (err : any) 
    {
      console.error(err.message);
      // console.log(err.stack);
    } 
    finally 
    {
      setIsLoading(false);
    }
  }, [mappingData]);

  // rebuilding site choices and selection on choice tree modification
  useEffect(()=>{
    try{
      setSiteChoices(Array.from(choiceTree.keys()) );
      setSelectedSites(Array.from(choiceTree.keys()));
    }
    catch (err : any) 
    {
      console.error(err.message);
      // console.log(err.stack);
    }
  }, [choiceTree])
  
  // rebuilding subsite choices on site selection modification
  useEffect(() => {
    try{
      const subsitesToShow = Array.from(new Set(
        selectedSites.map(
           (value) => Array.from((choiceTree.get(value) as Map<string, string[]>).keys())
          ).flat()
      ));

      setSubsiteChoices(subsitesToShow);
      setSelectedSubsites(subsitesToShow);
    }
    catch (err : any) 
    {
      console.error(err.message);
      // console.log(err.stack);
    }
  }, [selectedSites])

  
  // rebuilding parameter choices on subsite selection modification
  useEffect(() => {
    try{
      const selectedSitesData = selectedSites.map( site =>  choiceTree.get(site)!);;
      const availableParameters = new Set<string>();
      for(const siteData of selectedSitesData)
      {
        for(const selectedSubsite of selectedSubsites)
        {
          const parameters = siteData.get(selectedSubsite);
          parameters?.forEach(
            parameter => availableParameters.add(parameter));
        }
      }

      console.log("available parameters:");
      console.log(availableParameters);
      setParameterChoices(Array.from(availableParameters));
      setSelectedParameters(Array.from(availableParameters));
      setParameterMapData(ExtractMultiParameterMapData(mappingData, selectedSites, selectedSubsites));   
    }
    catch (err : any) 
    {
      console.error(err.message);
      // console.log(err.stack);
    }
  }, [selectedSubsites])


  // extract selectedParameterValues when selectedParameter changes
  useEffect(() => {
    try {
      if(!mappingData || !selectedParameters)
      {
        return;
      }

      const parameterValues = new Map<string, number[]>();
      for (const rowOfSites of mappingData['Content']['sites'])
      {
        // console.info(rowOfSites);
        // console.info(`${rowOfSites.length} cols to traverse`);
        for (const site of rowOfSites) {
          // console.info(`adding site name ${site.name}`);
          if (!selectedSites.includes(site.name)) {
            continue;
          }

          for (const subsite of site.subsites) 
          {
            if(!selectedSubsites.includes(subsite.name))
            {
              continue;
            }
            
            for (const parameter in subsite) 
            {
              if(!selectedParameters.includes(parameter))
              {
                continue;
              }

              if(!parameterValues.has(parameter))
              {
                parameterValues.set(parameter, []);
              }

              const value = (subsite as any)[parameter] as number;
              parameterValues.get(parameter)?.push(value);
            }
          }
        }
      }

      setParameterValuesToShow(parameterValues);
    }
    catch(err : any)
    {
      console.error(err.message);
      console.log(err.stack);
    }}, [selectedParameters])
  
  useEffect(() => {
    const data : Map<string,SingleParameterBarChartData> = new Map();
    for(var [param, values] of parameterValuesToShow)
    {
      let max = Math.max(...values);
      let min = Math.min(...values);
      const margin = ( max - min ) / 20;
      max += margin;
      min -= margin;
      const step = (max - min) / 10;
      
      const bining : Array<{name: string, value: number}> = [];
      for(let i = 0; i < 10; ++i)
      {
        const from = min + i*step;
        const to = min + (i+1)*step;
        bining.push(
          {
            name : `${from.toPrecision(3)} to ${to.toPrecision(3)}`,
            value : values.filter(x => x >= from && x < to).length
          });
      }

      data.set(param, bining);
    }

    setAllBarChartData(data);
  }, [parameterValuesToShow])
  

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
      {/* Dashboard actions */}
      <div className="sm:flex sm:justify-between sm:items-center mb-8">
        {/* Title */}
          <h1 className="text-2xl text-gray-800 dark:text-gray-100 font-bold">
            Mapping Analysis
          </h1>
      </div>
      <div className="flex flex-row gap-4">
        {/* Selectors */}
        {!isLoading && mappingData && (
          <div className="shrink flex flex-col flex-nowrap gap-2">          
            {/* List of sites */}
            <label>Sites:</label>
            <MultiSelector 
              name="SelectParameters"
              choices={siteChoices}
              setSelectedChoices={setSelectedSites}
              selectedChoices={selectedSites}
            /> 
            {/* List of subsites */}
            <label>Subsites:</label>
            <MultiSelector 
              name="SelectParameters"
              choices={subsiteChoices}
              setSelectedChoices={setSelectedSubsites}
              selectedChoices={selectedSubsites}
            />  
            {/* List of parameters */}
            <label>Parameters:</label>
            <MultiSelector
              name="SelectParameters"
              choices={parameterChoices}
              setSelectedChoices={setSelectedParameters}
              selectedChoices={selectedParameters}
            />
          </div>
        )}
        <div className="grow flex flex-wrap gap-4"> 
        {/* charts */}
        {
          (selectedParameters.map(param => allBarChartData.get(param) && allHeatMapData.get(param) && (
          <div key={param}>
            <div className="text-center font-semibold mb-2">{param} </div>
            <div className="flex flex-wrap gap-4">
              <D3Barplot data={allBarChartData.get(param)!} width={500} height={500}/>
              <Heatmap width={500} height={500} data={allHeatMapData.get(param)!}/>
            </div>
          </div>)))            
        }
        </div>
      </div>
    </div>
  );
}

export default MappingDashboard;
