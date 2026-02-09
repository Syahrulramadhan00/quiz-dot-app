import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useQuizStore = create(
  persist(
    (set, get) => ({
      user: null,
      questions: [],
      currentIndex: 0,
      userAnswers: [],
      timeLeft: 60,
      isFinished: false,

      login: (name) => set({ user: name }),
      
      setQuestions: (data) => set({ 
        questions: data, 
        currentIndex: 0, 
        userAnswers: [], 
        isFinished: false,
        timeLeft: 120 
      }),
      
      answerQuestion: (answer) => {
        const state = get();
        const currentQuestion = state.questions[state.currentIndex];

        const isCorrect = answer === currentQuestion.correct_answer;
        
        const newAnswers = [...state.userAnswers, { answer, isCorrect }];
        
        if (state.currentIndex + 1 < state.questions.length) {
          set({ 
            userAnswers: newAnswers, 
            currentIndex: state.currentIndex + 1 
          });
        } else {
          set({ 
            userAnswers: newAnswers, 
            isFinished: true 
          });
        }
      },
      
      tick: () => {
        const state = get();
        if (state.isFinished) return;
        
        if (state.timeLeft <= 1) {
             set({ timeLeft: 0, isFinished: true });
        } else {
             set({ timeLeft: state.timeLeft - 1 });
        }
      },
      
      resetQuiz: () => set({ 
        questions: [], 
        currentIndex: 0, 
        userAnswers: [], 
        timeLeft: 60, 
        isFinished: false,
        user: null
      }),

      restartQuiz: () => set({
        currentIndex: 0,
        userAnswers: [],
        timeLeft: 60,
        isFinished: false
      })
    }),
    { name: 'quiz-storage' }
  )
);
