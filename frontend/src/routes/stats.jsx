import { createFileRoute } from '@tanstack/react-router';
import TaskStats from '../components/TaskStats';
// import { useTasks } from '../hooks/useTasks';

export const Route = createFileRoute('/stats')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div >
      <h1>Statistiques des tâches</h1>
      <div className="todo-stats">
            <div id="todo-stats__chart">
                <TaskStats/>
            </div>
        </div>
    </div>
    
  );
}