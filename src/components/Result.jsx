import { useQuizStore } from '../store/useQuizStore';
import { Trophy, RefreshCw, XCircle, CheckCircle, LogOut } from 'lucide-react';

export default function Result() {
  const { user, userAnswers, questions, restartQuiz, resetQuiz } = useQuizStore();

  const total = questions.length;
  const answered = userAnswers.length;
  
  const correct = userAnswers.filter(a => a.isCorrect).length;
  const incorrect = userAnswers.filter(a => !a.isCorrect).length;
  const unanswered = total - (correct + incorrect);
  

  const score = Math.round((correct / total) * 100);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <div className="w-full max-w-lg bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-700 text-center relative overflow-hidden">

        <div className="absolute top-0 inset-x-0 h-2 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500" />
        
        <div className="mb-6 flex justify-center">
            <div className={`p-4 rounded-full ${score >= 70 ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                <Trophy className="w-16 h-16" />
            </div>
        </div>

        <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>
        <p className="text-gray-400 mb-8">Great job, <span className="text-white font-semibold">{user}</span>!</p>

        <div className="text-6xl font-bold mb-8 bg-linear-to-b from-white to-gray-400 bg-clip-text text-transparent">
          {score}%
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-700/50 p-4 rounded-xl border border-gray-600">
            <div className="flex items-center justify-center mb-2 text-green-400">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold">{correct}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">Correct</div>
          </div>
          
          <div className="bg-gray-700/50 p-4 rounded-xl border border-gray-600">
            <div className="flex items-center justify-center mb-2 text-red-400">
              <XCircle className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold">{incorrect + unanswered}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">Wrong</div>
          </div>

          <div className="bg-gray-700/50 p-4 rounded-xl border border-gray-600">
            <div className="flex items-center justify-center mb-2 text-blue-400">
              <span className="font-mono text-xl">Σ</span>
            </div>
            <div className="text-2xl font-bold">{answered}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">Answered</div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={restartQuiz}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
          >
            <RefreshCw className="mr-2 h-5 w-5" />
            Try Again
          </button>
          
          <button
            onClick={resetQuiz}
            className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center border border-gray-600"
          >
            <LogOut className="mr-2 h-5 w-5" />
            New User
          </button>
        </div>
      </div>
    </div>
  );
}
