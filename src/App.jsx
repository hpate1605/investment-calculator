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
    setUserInput({ ...userInput, [name]: value });
  }

  const input = {
    initialInvestment: Number(userInput.initialInvestment),
    annualInvestment: Number(userInput.annualInvestment),
    expectedReturn: Number(userInput.expectedReturn),
    duration: Number(userInput.duration),
  };

  const durationIsValid = input.duration >= 1 && input.duration <= 100;

  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      {!durationIsValid ? (
        <p className="center">Please enter a duration between 1 and 100.</p>
      ) : (
        <Results input={input} />
      )}
    </>
  );
}

export default App;
