import React from 'react';
import TaskList from './components/TaskList';
import 'antd/dist/reset.css';

function App() {
  return (
    <div style={{ padding: 24 }}>
      <h1>TaskApp Dashboard</h1>
      <TaskList />
    </div>
  );
}

export default App;
