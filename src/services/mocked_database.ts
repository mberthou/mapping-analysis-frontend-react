import { MappingData } from "../types/mappingdata.ts";
import table_data from "../resources/mocked_database_data.ts";


export function getAllProductIds(): string[] {
  return [...new Set(table_data.map((item: MappingData) => item.ProductId))];
}

export function getSampleIds(productId?: string): string[] {
  const sampleIds_predicates = (item: MappingData) => (!productId || item.ProductId === productId);
  return [...new Set(table_data.filter(sampleIds_predicates).map((item: MappingData) => item.SampleId))];
}

export function getMeasurementIds(productId: string, sampleId: string): string[] {
  const measurements_predicate = (item: MappingData) => item.ProductId === productId && item.SampleId === sampleId;
  return [...new Set(table_data.filter(measurements_predicate).map((item: MappingData) => item.MeasurementId))];
}

export function getSampleData(productId: string, sampleId: string, measurementId: string): MappingData | undefined {
  const sample_predicate = (item: MappingData) => productId &&sampleId && measurementId && item.ProductId === productId && item.SampleId === sampleId && item.MeasurementId === measurementId;
  return table_data.find(sample_predicate);
}
