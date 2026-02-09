import { useEffect } from 'react';
import { useQuizStore } from '../store/useQuizStore';
import { CheckCircle2, Timer } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Quiz() {
  const { 
    questions, 
    currentIndex, 
    answerQuestion, 
    timeLeft, 
    tick, 
    isFinished 
  } = useQuizStore();

  useEffect(() => {
    if (timeLeft > 0 && !isFinished) {
      const timer = setInterval(() => {
        tick();
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft, isFinished, tick]);

  const resetQuiz = useQuizStore((state) => state.resetQuiz);
  
  if (!questions || questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
        <p className="mb-4 text-xl">No questions loaded.</p>
        <button 
            onClick={resetQuiz}
            className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-bold transition-colors"
        >
            Reset Quiz
        </button>
      </div>
    );
  }
  
  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;


  const decodeHTML = (html) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <div className="w-full max-w-2xl bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">

        <div className="bg-gray-750 p-6 flex justify-between items-center border-b border-gray-700 bg-gray-800/50">
          <div className="flex items-center space-x-2">
            <span className="bg-blue-900/50 text-blue-300 px-3 py-1 rounded-full text-sm font-medium border border-blue-800">
              Question {currentIndex + 1}/{questions.length}
            </span>
          </div>
          <div className={cn(
            "flex items-center space-x-2 px-3 py-1 rounded-full border transition-colors duration-300",
            timeLeft < 10 ? "text-red-400 bg-red-900/20 border-red-800" : "text-gray-300 bg-gray-700/50 border-gray-600"
          )}>
            <Timer className="w-4 h-4" />
            <span className="font-mono text-lg font-bold">{timeLeft}s</span>
          </div>
        </div>


        <div className="w-full bg-gray-700 h-1.5">
          <div 
            className="bg-linear-to-r from-blue-500 to-purple-500 h-1.5 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>


        <div className="p-8">
            <div className="mb-2 text-sm text-gray-400 uppercase tracking-wider font-semibold">
                {decodeHTML(currentQuestion.category)}
            </div>
          <h2 className="text-2xl font-bold mb-8 leading-relaxed">
            {decodeHTML(currentQuestion.question)}
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {currentQuestion.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => answerQuestion(opt)}
                className="group relative flex items-center p-4 rounded-xl border border-gray-700 bg-gray-700/30 hover:bg-gray-700 transition-all hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 text-left"
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-800 border border-gray-600 text-gray-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-colors mr-4 text-sm font-bold shrink-0">
                  {String.fromCharCode(65 + i)}
                </div>
                <span className="text-lg text-gray-200 group-hover:text-white transition-colors">
                  {decodeHTML(opt)}
                </span>
                

                <div className="absolute right-4 opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0 text-blue-400">
                    <CheckCircle2 className="w-5 h-5" />
                </div>
              </button>
            ))}
          </div>
        </div>


        <div className="p-4 bg-gray-800/80 text-center text-xs text-gray-500 border-t border-gray-700">
          Select an answer to proceed automatically
        </div>
      </div>
    </div>
  );
}
