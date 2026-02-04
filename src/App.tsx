// import React from 'react';
import { useState } from 'react';
// import Like from './components/Like';
import ExpensesList from './components/expense-tracker/components/ExpensesList';
import ExpenseFilter from './components/expense-tracker/components/ExpenseFilter';
import ExpenseForm from './components/expense-tracker/components/ExpenseForm';

function App() {
	const [expenses, setExpenses] = useState([
		{ id: 1, description: 'aaa', amount: 10, category: 'Entertainment' },
		{ id: 2, description: 'aba', amount: 1, category: 'Utilities' },
		{ id: 3, description: 'aca', amount: 10, category: 'Groceries' },
		{ id: 4, description: 'ala', amount: 10, category: 'Entertainment' },
	]);

	const [selectedCategory, setSelectedCategory] = useState('');
	const visibleExpenses = selectedCategory ? expenses.filter(e => e.category === selectedCategory) : expenses;

	return (
		<>
			<div>
				<div className="mb-5">
					<ExpenseForm onSubmit={expense => setExpenses([...expenses, { ...expense, id: expenses.length + 1}])}/>
				</div>
				<div className="mb-3">
					<ExpenseFilter onSelectCategory={category => setSelectedCategory(category)} />
				</div>
				<ExpensesList expenses={visibleExpenses} onDelete={(id) => setExpenses(expenses.filter(e => e.id !== id))} />

			</div>
		</>
	);
}
export default App;
