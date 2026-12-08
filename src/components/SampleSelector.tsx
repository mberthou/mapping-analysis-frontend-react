import { useEffect, useState, FC } from "react";
import {
  getAllProductIds,
  getSampleIds,
  getMeasurementIds,
} from "../services/mocked_database";
import SingleSelector from "./SingleSelector";
import { useSample } from "../utils/SampleContext";

const SampleSelector: FC = () => {
  const { setSelectedData } = useSample();
  const [selectedProductId, setSelectedProductId] = useState("-");
  const [selectedSampleId, setSelectedSampleId] = useState("-");
  const [selectedMeasurementId, setSelectedMeasurementId] = useState("-");

useEffect(() => {
    setSelectedData(
      selectedProductId === "-" ? undefined : selectedProductId,
      selectedSampleId === "-" ? undefined : selectedSampleId,
      selectedMeasurementId === "-" ? undefined : selectedMeasurementId);
  }, [selectedProductId, selectedSampleId, selectedMeasurementId, setSelectedData]);

  const [productIdList] = useState<string[]>([
    "-",
    ...getAllProductIds(),
  ]);
  const [sampleIdList, setSampleIdList] = useState<string[]>([
    "-",
    ...getSampleIds(),
  ]);
  const [measurementIdList, setMeasurementIdList] = useState<string[]>([
    "-",
    ...getMeasurementIds("", ""),
  ]);

  useEffect(() => {
    const samples = getSampleIds(
      selectedProductId === "-" ? undefined : selectedProductId
    );
    setSampleIdList(["-", ...samples]);
  }, [selectedProductId]);

  useEffect(() => {
    const productId = selectedProductId === "-" ? "" : selectedProductId;
    const sampleId = selectedSampleId === "-" ? "" : selectedSampleId;
    setMeasurementIdList(["-", ...getMeasurementIds(productId, sampleId)]);
  }, [selectedSampleId]);

  return (
    <div className="flex flex-col gap-4">
      <label>Select Product:</label>
      <SingleSelector
        name="Product ID"
        choices={productIdList}
        selectedChoice={selectedProductId}
        setSelectedChoice={setSelectedProductId}
      />
      <label>Select Sample:</label>
      <SingleSelector
        name="Sample ID"
        choices={sampleIdList}
        selectedChoice={selectedSampleId}
        setSelectedChoice={setSelectedSampleId}
      />
      <label>Select Measurement:</label>
      <SingleSelector
        name="Measurement ID"
        choices={measurementIdList}
        selectedChoice={selectedMeasurementId}
        setSelectedChoice={setSelectedMeasurementId}
      />
    </div>
  );
};

export default SampleSelector;
