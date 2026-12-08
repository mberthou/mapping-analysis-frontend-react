import { createContext, useContext, useState, ReactNode, FC } from "react";

interface SampleContextType {
  selectedProductId: string | undefined;
  selectedSampleId: string | undefined;
  selectedMeasurementId: string | undefined;
  setSelectedData: (
    productId: string | undefined,
    sampleId: string | undefined,
    measurementId: string | undefined
  ) => void;
}

const SampleContext = createContext<SampleContextType | undefined>(undefined);

export const SampleProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedProductId, setSelectedProductId] = useState<string | undefined>(
    undefined
  );
  const [selectedSampleId, setSelectedSampleId] = useState<string | undefined>(
    undefined
  );
  const [selectedMeasurementId, setSelectedMeasurementId] = useState<
    string | undefined
  >(undefined);

  const setSelectedData = (
    productId: string | undefined,
    sampleId: string | undefined,
    measurementId: string | undefined
  ) => {
    setSelectedProductId(productId);
    setSelectedSampleId(sampleId);
    setSelectedMeasurementId(measurementId);
  };

  return (
    <SampleContext.Provider
      value={{
        selectedProductId,
        selectedSampleId,
        selectedMeasurementId,
        setSelectedData,
      }}
    >
      {children}
    </SampleContext.Provider>
  );
};

export const useSample = () => {
  const context = useContext(SampleContext);
  if (!context) {
    throw new Error("useSample must be used within a SampleProvider");
  }
  return context;
};
