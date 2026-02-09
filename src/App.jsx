import { useQuizStore } from './store/useQuizStore';
import Login from './components/Login';
import Quiz from './components/Quiz';
import Result from './components/Result';

function App() {
  const user = useQuizStore((state) => state.user);
  const isFinished = useQuizStore((state) => state.isFinished);


  if (!user) {
    return <Login />;
  }


  if (isFinished) {
    return <Result />;
  }


  return <Quiz />;
}

export default App;
