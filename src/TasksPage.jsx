import { TasksIndex } from "./TasksIndex";
import { TasksNew } from "./TasksNew";
import { TasksShow } from "./TasksShow";

export function TasksPage() {
  const tasks = [
    { id: 1, name: "Complete English Project", description: "Due December 16", done: false },
    { id: 2, name: "Finish Chemistry Assignments", description: "Due December 9", done: false },
    { id: 3, name: "Take Algebra 2 Test", description: "Taken December 4", done: true }
  ];
  return (
    <main>
      <TasksNew />
      <TasksIndex tasksProp={tasks} />
      <TasksShow />
    </main>
  );
}