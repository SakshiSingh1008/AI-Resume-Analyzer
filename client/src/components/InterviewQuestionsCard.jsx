function InterviewQuestionsCard({ analysis }) {
  if (!analysis?.interviewQuestions?.length) {
    return <p className="text-slate-400">No interview questions available.</p>;
  }

  return (
    <div className="space-y-3">
      {analysis.interviewQuestions.map((question, index) => (
        <div
          key={index}
          className="rounded-lg border border-slate-200 p-3 bg-slate-50"
        >
          <p className="text-sm font-medium text-slate-700">
            {index + 1}. {question}
          </p>
        </div>
      ))}
    </div>
  );
}

export default InterviewQuestionsCard;
