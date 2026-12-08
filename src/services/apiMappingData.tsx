import {MappingData} from '../types/mappingdata'
import { getSampleData } from "./mocked_database";

export const getMappingData = async (productId : string | undefined, sampleId: string | undefined, measurementId: string | undefined  ) : Promise<MappingData | undefined> => {
  return (productId && sampleId && measurementId) ? getSampleData(productId, sampleId, measurementId) : undefined ;
}