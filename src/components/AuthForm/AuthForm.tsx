import css from "./AuthForm.module.css";
import type { AuthFormData } from "../../types/types";

type AuthFormProps = {
  formData: AuthFormData;
  onChange: (field: keyof AuthFormData, value: string) => void;
  onToggleRegister: () => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  error: string;
  success: string;
};

export default function AuthForm({
  formData,
  onChange,
  onToggleRegister,
  onSubmit,
  error,
  success,
}: AuthFormProps) {
  const { email, password, confirmPassword, isRegister } = formData;

  return (
    <div className={css.welcome}>
      <h2>{isRegister ? "Реєстрація" : "Увійти"}</h2>
      <p>Увійдіть, щоб почати керувати завданнями</p>

      <div className={css.tabContainer}>
        <button
          className={`${css.tabButton} ${!isRegister ? css.activeTab : ""}`}
          onClick={onToggleRegister}
        >
          Увійти
        </button>
        <button
          className={`${css.tabButton} ${isRegister ? css.activeTab : ""}`}
          onClick={onToggleRegister}
        >
          Реєстрація
        </button>
      </div>

      <form onSubmit={onSubmit} className={css.form}>
        <input
          type="email"
          value={email}
          onChange={(e) => onChange("email", e.target.value)}
          placeholder="Email"
          className={css.input}
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => onChange("password", e.target.value)}
          placeholder="Пароль"
          className={css.input}
          required
        />
        {isRegister && (
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => onChange("confirmPassword", e.target.value)}
            placeholder="Підтвердіть пароль"
            className={css.input}
            required
          />
        )}
        {error && <p className={css.error}>{error}</p>}
        {success && <p className={css.success}>{success}</p>}
        <button type="submit" className={css.btn}>
          {isRegister ? "Зареєструватися" : "Увійти"}
        </button>
      </form>
    </div>
  );
}
