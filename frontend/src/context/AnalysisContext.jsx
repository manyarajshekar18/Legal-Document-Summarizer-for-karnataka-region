import { createContext, useContext, useState } from "react";

const AnalysisContext = createContext();

export function AnalysisProvider({ children }) {
  const [analysis, setAnalysis] = useState(null);
  const [fileName, setFileName] = useState("");

  return (
    <AnalysisContext.Provider
      value={{
        analysis,
        setAnalysis,
        fileName,
        setFileName,
      }}
    >
      {children}
    </AnalysisContext.Provider>
  );
}

export function useAnalysis() {
  return useContext(AnalysisContext);
}