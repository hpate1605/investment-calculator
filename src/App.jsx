import { useState } from 'react';
import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';
import Results from './components/Results.jsx';

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 300,
    expectedReturn: 5.5,
    duration: 12,
  });

  function handleChange(name, value) {
    setUserInput({ ...userInput, [name]: Number(value) });
  }

  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      {userInput.duration < 1 ? (
        <p className="center">Please enter a duration greater than zero.</p>
      ) : (
        <Results input={userInput} />
      )}
    </>
  );
}

export default App;
