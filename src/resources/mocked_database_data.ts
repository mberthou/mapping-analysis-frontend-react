import mapping1_10x10 from './mapping1_10x10.json';
import mapping_25x25 from './mapping_25x25_simplified.json';
import { MappingData } from '../types/mappingdata';

const table_data: MappingData[] = [
  {
    Id: "2199744e-2799-40f3-805e-0320fa70a6c0",
    ProductId: "product01",
    SampleId: "sample01",
    MeasurementId: "measurement01",
    Content: mapping1_10x10.Content,
  },
  {
    Id: "9b1ba42b-5564-4313-a0ac-e857c51e29c5",
    ProductId: "product01",
    SampleId: "sample02",
    MeasurementId: "measurement01",
    Content: mapping_25x25.Content,
  },
  {
    Id: "0a1353b9-0f65-4207-972a-32fddaba21fc",
    ProductId: "product01",
    SampleId: "sample03",
    MeasurementId: "measurement01",
    Content: mapping1_10x10.Content,
  },
  {
    Id: "832bf302-93c2-4779-a815-f588f8137880",
    ProductId: "product01",
    SampleId: "sample02",
    MeasurementId: "measurement02",
    Content: mapping1_10x10.Content,
  },
  {
    Id: "fba4116f-3290-4330-916c-a7d6e06cbb5f",
    ProductId: "product02",
    SampleId: "sample04",
    MeasurementId: "measurement01",
    Content: mapping1_10x10.Content,
  },
  {
    Id: "7e0b75af-8789-4325-a62a-660a64141669",
    ProductId: "product03",
    SampleId: "sample05",
    MeasurementId: "measurement01",
    Content: mapping1_10x10.Content,
  },
];

export default table_data;
