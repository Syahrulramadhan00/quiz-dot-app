import { useState } from 'react';
import { useQuizStore } from '../store/useQuizStore';
import { fetchQuestions } from '../lib/fetcher';
import { Loader2 } from 'lucide-react';

export default function Login() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useQuizStore((state) => state.login);
  const setQuestions = useQuizStore((state) => state.setQuestions);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    setLoading(true);
    try {
        const questions = await fetchQuestions(10, 'multiple');
        if (!questions || questions.length === 0) {
            throw new Error('No questions found');
        }

        const processedQuestions = questions.map(q => ({
            ...q,
            options: [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5)
        }));

        setQuestions(processedQuestions);
        login(name);
    } catch (error) {
        console.error(error);
        alert('Failed to start quiz. Please try again.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <div className="w-full max-w-md bg-gray-800 rounded-lg shadow-xl p-8 border border-gray-700">
        <h1 className="text-3xl font-bold text-center mb-2 bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          React Quiz App
        </h1>
        <p className="text-center text-gray-400 mb-8">Enter your name to start the challenge</p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-gray-500 text-white"
              placeholder="John Doe"
              autoComplete="off"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !name.trim()}
            className="w-full bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2 h-5 w-5" />
                Preparing Quiz...
              </>
            ) : (
              'Start Quiz'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
