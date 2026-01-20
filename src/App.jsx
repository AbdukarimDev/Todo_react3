import React, { useState } from "react";
import styled from "styled-components";

const Box = styled.div`
  width: 320px;
  margin: 40px auto;
  padding: 20px;
  border-radius: 14px;
  background: linear-gradient(135deg, #0f172a, #1e293b);
  color: white;
  box-shadow: 0 12px 30px rgba(0,0,0,0.4);
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 15px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: none;
  outline: none;
  margin-bottom: 10px;
`;

const Button = styled.button`
  width: 100%;
  padding: 10px;
  background: #22d3ee;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    background: #06b6d4;
  }
`;

const List = styled.ul`
  margin-top: 15px;
  padding: 0;
  list-style: none;
`;

const Item = styled.li`
  background: #334155;
  padding: 8px 10px;
  border-radius: 6px;
  margin-bottom: 8px;
`;

const Todo3 = () => {
  const [task, setTask] = useState([]);
  const [newTask, setNewTask] = useState("");

  const addTodo = () => {
    if (newTask.trim() !== "") {
      setTask([...task, newTask]);
      setNewTask("");
    }
  };

  return (
    <Box>
      <Title>Todo List 3</Title>

      <Input
        type="text"
        value={newTask}
        placeholder="Write task..."
        onChange={(e) => setNewTask(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addTodo()}
      />

      <Button onClick={addTodo}>ADD</Button>

      <List>
        {task.map((item, index) => (
          <Item key={index}>{item}</Item>
        ))}
      </List>
    </Box>
  );
};

export default Todo3;
