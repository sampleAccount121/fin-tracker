import './App.css';
import { calculateBalance, calculateSavingsPercentage } from './utils/finance';

function App() {
  const income = 5000;
  const expenses = 3200;
  const savings = 1000;

  const balance = calculateBalance(income, expenses);

  const savingsPercentage = calculateSavingsPercentage(income, savings);

  return(
    <div className='dashboard'>
      <header>
        <h1>Finance Dashboard</h1>
        <p>Overview of your financial activity</p>
      </header>
      <section className='cards'>
          <div className='card'>
            <h3>Total Income</h3>
            <h2>${income.toLocaleString()}</h2>
          </div>
          <div className='card'>
            <h3>Total Expenses</h3>
            <h2>${expenses.toLocaleString()}</h2>
          </div>
          <div className='card'>
            <h3>Remaining Balance</h3>
            <h2>${balance.toLocaleString()}</h2>
          </div>
          <div className='card'>
            <h3>Savings</h3>
            <h2>${savings}</h2>
            <p>{savingsPercentage}% of income</p>
          </div>
      </section>
    </div>
  );
}

export default App;