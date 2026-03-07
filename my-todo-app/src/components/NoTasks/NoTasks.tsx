import css from "./NoTasks.module.css";

export default function NoTasks() {
  return (
    <div className={css.noTasksContainer}>
      <span role="img" aria-label="empty inbox" className={css.noTasksIcon}>
        📭
      </span>
      <p>Завдань поки немає. Додай перше!</p>
    </div>
  );
}
