import React, { useState, useEffect } from "react";
import HabitForm from "./components/HabitForm";
import HabitList from "./components/HabitList";
import ProgressChart from "./components/ProgressChart";

function App() {

  // Load habits from localStorage
  const storedHabits = JSON.parse(localStorage.getItem("habits")) || [];
  const [habits, setHabits] = useState(storedHabits);

  // Save habits to localStorage
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = (habit) => {
    setHabits([...habits, { name: habit, completed: false }]);
  };

  const toggleHabit = (index) => {
    const updatedHabits = [...habits];
    updatedHabits[index].completed = !updatedHabits[index].completed;
    setHabits(updatedHabits);
  };

  // Delete Habit Function
  const deleteHabit = (index) => {
    const updatedHabits = habits.filter((_, i) => i !== index);
    setHabits(updatedHabits);
  };

  return (
    <div className="container">
      <h1>Habit Tracker</h1>

      <HabitForm addHabit={addHabit} />

      <p>Total Habits: {habits.length}</p>

      <HabitList
        habits={habits}
        toggleHabit={toggleHabit}
        deleteHabit={deleteHabit}
      />

      <ProgressChart habits={habits} />

    </div>
  );
}

export default App;