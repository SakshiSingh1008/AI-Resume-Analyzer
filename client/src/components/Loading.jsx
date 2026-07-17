import { useEffect, useState } from "react";

function Loading() {
  const allSteps = [
    " Reading Resume...",
    " Extracting Skills...",
    " Comparing Skills...",
    " Generating AI Verdict...",
    "Preparing Final Report...",
  ];

  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < allSteps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-8 bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-center text-blue-600">
        Analyzing Resume
      </h2>

      <div className="flex justify-center mt-6">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>

      <div className="mt-8 space-y-4">
        {allSteps.map((step, index) => (
          <div
            key={index}
            className={`flex gap-3 text-lg ${
              index <= currentStep ? "text-green-600" : "text-gray-400"
            }`}
          >
            <span>{index <= currentStep ? "✔" : "○"}</span>

            <span>{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Loading;
