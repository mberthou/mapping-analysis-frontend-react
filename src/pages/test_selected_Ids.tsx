import { FC } from "react";
import { useSample } from "../utils/SampleContext";

const TestSelectedIds: FC = () => {
  const { selectedProductId, selectedSampleId, selectedMeasurementId } = useSample();

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
      <div className="mb-4">
        <h2 className="text-xl font-semibold">Selected IDs</h2>
        <p>Product ID: {selectedProductId}</p>
        <p>Sample ID: {selectedSampleId}</p>
        <p>Measurement ID: {selectedMeasurementId}</p>
      </div>
    </div>
  );
}

export default TestSelectedIds;
