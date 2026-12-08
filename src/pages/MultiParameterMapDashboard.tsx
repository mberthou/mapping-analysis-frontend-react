import { FC, useState, useEffect } from "react";
import {MappingData} from '../types/mappingdata'
import { getMappingData } from "../services/apiMappingData";
import MultiSelector from "../components/MultiSelector";
import { MultiParameterMap } from "../chart/MultiParameterMap";
import { ParameterMapData } from "../types/ParameterMapData";
import { ExtractMultiParameterMapData } from "../utils/ExtractMultiParameterMapData";
import { getChoiceTree } from "../utils/choiceTree";
import { useSample } from "../utils/SampleContext";
import { BinType } from "../types/binning";

const MultiParameterMapDashboard: FC = () => {
  const { selectedProductId, selectedSampleId, selectedMeasurementId } = useSample();
  
  const [isLoading, setIsLoading] = useState(false);
  const [mappingData, setMappingData] = useState<MappingData>();
  
  const [choiceTree, setChoiceTree] = useState<Map<string, Map<string, string[]>>>(new Map())

  const [siteChoices, setSiteChoices] = useState<string[]>([]);
  const [selectedSites, setSelectedSites] = useState<string[]>([]);
  
  const [subsiteChoices, setSubsiteChoices] = useState<string[]>([]);
  const [selectedSubsites, setSelectedSubsites] = useState<string[]>([]);
  
  const [allParameterMapData, setParameterMapData] = useState<ParameterMapData>(new Map());
      
  const [bins, setBins] = useState<BinType[]>([
      { id: 1, name: "Bin 1", formula: "Vf > 3", color: "#ff0000" },
      { id: 2, name: "Bin 2", formula: "Vf > 3.5", color: "#00ff00" },
  ]);

  // Load mapping data based on selected sample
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
      setParameterMapData(ExtractMultiParameterMapData(mappingData, selectedSites, selectedSubsites));   
    }
    catch (err : any) 
    {
      console.error(err.message);
      // console.log(err.stack);
    }
  }, [ selectedSites,selectedSubsites, mappingData])
  
  console.info("Rendering MultiParameterMapDashboard");

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
      {/* Dashboard actions */}
      <div className="sm:flex sm:justify-between sm:items-center mb-8">
        {/* Title */}
          <h1 className="text-2xl text-gray-800 dark:text-gray-100 font-bold">
            Multi Parameter Map of {mappingData?.ProductId} / {mappingData?.SampleId} / {mappingData?.MeasurementId}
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
          </div>
        )}
        <div className="grow flex flex-wrap gap-4"> 
        {/* charts */}
        <MultiParameterMap data={allParameterMapData} width={800} height={800} bins={bins} setBins={setBins}/>
        </div>
      </div>
    </div>
  );
}

export default MultiParameterMapDashboard;
