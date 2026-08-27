import { CheckCircle2, AlertTriangle, ShieldCheck, DollarSign } from 'lucide-react';

export default function AdvisoryResult({ result }) {
  if (!result || !result.ai_response) return null;
  const ai = result.ai_response;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold mb-1">Advisory Report</h2>
          <p className="text-slate-400 text-sm">Generated for {result.farms?.name || 'Farm'}</p>
        </div>
        <div className="text-right">
          <div className="inline-flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-full border border-slate-700">
            <span className="text-sm font-medium text-slate-300">Confidence</span>
            <div className="flex items-center gap-1 font-bold text-green-400">
              {ai.confidence_score}%
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-blue-100 p-1.5 rounded text-blue-700">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Diagnosis & Recommendation</h3>
          </div>
          <p className="text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
            {ai.diagnosis_or_recommendation}
          </p>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-amber-100 p-1.5 rounded text-amber-700">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Action Steps</h3>
          </div>
          <ul className="space-y-2">
            {ai.action_steps?.map((step, idx) => (
              <li key={idx} className="flex gap-3 text-slate-700 bg-white border border-slate-100 p-3 rounded-lg shadow-sm">
                <span className="font-bold text-slate-300 select-none">{idx + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-green-100 p-1.5 rounded text-green-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Preventative Measures</h3>
          </div>
          <ul className="space-y-2">
            {ai.preventative_measures?.map((measure, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-700">
                <div className="mt-1 h-1.5 w-1.5 rounded-full bg-green-500 shrink-0" />
                <span>{measure}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
          <div className="flex items-center gap-2 text-slate-600 font-medium">
            <DollarSign className="h-5 w-5 text-slate-400" />
            Cost Impact Estimate
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-bold ${
            ai.estimated_cost_impact === 'Low' ? 'bg-green-100 text-green-700' :
            ai.estimated_cost_impact === 'Medium' ? 'bg-amber-100 text-amber-700' :
            'bg-red-100 text-red-700'
          }`}>
            {ai.estimated_cost_impact}
          </span>
        </div>
      </div>
    </div>
  );
}
