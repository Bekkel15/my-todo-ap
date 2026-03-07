import TaskItem from "../TaskItem/TaskItem";
import css from "./TaskList.module.css";

type TaskListProps = {
  tasks: string[];
  setTasks: (tasks: string[]) => void;
  startEditing: (index: number, text: string) => void;
  editingIndex: number | null;
  editingText: string;
  setEditingText: (text: string) => void;
  saveEdit: () => void;
  cancelEdit: () => void;
};

export default function TaskList({
  tasks,
  setTasks,
  startEditing,
  editingIndex,
  editingText,
  setEditingText,
  saveEdit,
  cancelEdit,
}: TaskListProps) {
  return (
    <ul className={css.taskList}>
      {tasks.map((task, index) => (
        <TaskItem
          key={index}
          task={task}
          index={index}
          editingIndex={editingIndex}
          editingText={editingText}
          setEditingText={setEditingText}
          startEditing={startEditing}
          saveEdit={saveEdit}
          cancelEdit={cancelEdit}
          setTasks={setTasks}
          tasks={tasks}
        />
      ))}
    </ul>
  );
}
