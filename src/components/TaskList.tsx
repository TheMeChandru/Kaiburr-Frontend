import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button, message } from "antd";

interface TaskExecution {
  startTime: string;
  endTime: string;
  output: string;
}

interface Task {
  id: string;
  name: string;
  owner: string;
  command: string;
  taskExecutions: TaskExecution[];
}

const TaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // 👇 You can change this base URL according to backend port
  const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8080";

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/tasks`)
      .then((res) => {
        setTasks(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching tasks:", err);
        message.error("Failed to connect to backend API");
        setLoading(false);
      });
  }, [API_BASE_URL]);

  return (
    <Table dataSource={tasks} rowKey="id" loading={loading}>
      <Table.Column title="Name" dataIndex="name" key="name" />
      <Table.Column title="Owner" dataIndex="owner" key="owner" />
      <Table.Column title="Command" dataIndex="command" key="command" />
      <Table.Column
        title="Executions"
        key="taskExecutions"
        render={(text, record: Task) => (
          <ul>
            {record.taskExecutions?.map((exec, i) => (
              <li key={i}>
                {exec.output} ({exec.startTime})
              </li>
            ))}
          </ul>
        )}
      />
      <Table.Column
        title="Actions"
        key="actions"
        render={(text, record: Task) => (
          <Button onClick={() => alert(`Run command: ${record.command}`)}>
            Run
          </Button>
        )}
      />
    </Table>
  );
};

export default TaskList;
