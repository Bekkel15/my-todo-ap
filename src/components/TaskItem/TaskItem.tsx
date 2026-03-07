import css from "./TaskItem.module.css";

type TaskItemProps = {
  task: string;
  index: number;
  editingIndex: number | null;
  editingText: string;
  setEditingText: (text: string) => void;
  startEditing: (index: number, text: string) => void;
  saveEdit: () => void;
  cancelEdit: () => void;
  setTasks: (tasks: string[]) => void;
  tasks: string[];
};

export default function TaskItem({
  task,
  index,
  editingIndex,
  editingText,
  setEditingText,
  startEditing,
  saveEdit,
  cancelEdit,
  setTasks,
  tasks,
}: TaskItemProps) {
  return (
    <li
      key={index}
      className={css.taskItem}
      onDoubleClick={() => startEditing(index, task)}
    >
      {editingIndex === index ? (
        <div className={css.editForm}>
          <input
            type="text"
            value={editingText}
            onChange={(e) => setEditingText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") cancelEdit();
            }}
            autoFocus
            className={css.input}
          />
          <button className={css.saveBtn} onClick={saveEdit}>
            Зберегти
          </button>
          <button className={css.cancelBtn} onClick={cancelEdit}>
            Скасувати
          </button>
        </div>
      ) : (
        <>
          <span>{task}</span>
          <button
            className={css.deleteBtn}
            onClick={() =>
              setTasks([...tasks.filter((_, i) => i !== index)] as string[])
            }
          >
            ×
          </button>
        </>
      )}
    </li>
  );
}
