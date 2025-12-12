import { createFileRoute } from '@tanstack/react-router';
import TaskForm from '../components/TaskForm';
import { useTasks } from '../hooks/useTasks';
import EditTaskForm from '../components/EditTaskForm';
import TaskList from '../components/TaskList';
import React from "react";

export const Route = createFileRoute('/')({
  component: RouteComponent,
});

function RouteComponent() {
  const { tasks, toggleTask, deleteTask } = useTasks();
  const [editingTask, setEditingTask] = React.useState(null);

  return (
    <div className="tasks-page">
      <h1>Ma ToDo List</h1>

      <div className="ajoutTache">
        <TaskForm />
      </div>

      {editingTask && (
        <EditTaskForm
          task={editingTask}
          onClose={() => setEditingTask(null)}
        />
      )}
      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={setEditingTask}
      />
      
    </div>
  );
}
