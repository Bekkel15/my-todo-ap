import css from "./TaskForm.module.css";

type TaskFormProps = {
  newTask: string;
  setNewTask: (val: string) => void;
  addTask: () => void;
  isAdding: boolean;
  error: string;
};

export default function TaskForm({
  newTask,
  setNewTask,
  addTask,
  isAdding,
  error,
}: TaskFormProps) {
  return (
    <div className={css.taskFormContainer}>
      <div className={css.taskForm}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Нове завдання..."
          className={css.input}
          disabled={isAdding}
        />
        <button onClick={addTask} className={css.btn} disabled={isAdding}>
          {isAdding ? "Додається..." : "Додати"}
        </button>
      </div>
      {error && <p className={css.error}>{error}</p>}
    </div>
  );
}
