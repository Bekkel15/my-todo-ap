import css from "./ClearAllButton.module.css";

type ClearAllButtonProps = {
  onClick: () => void;
  className?: string;
};

export default function ClearAllButton({
  onClick,
  className = "",
}: ClearAllButtonProps) {
  return (
    <button onClick={onClick} className={`${css.clearAllBtn} ${className}`}>
      Очистити всі завдання
    </button>
  );
}
