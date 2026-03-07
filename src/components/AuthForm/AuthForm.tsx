import css from "./AuthForm.module.css";

type AuthFormProps = {
  formData: {
    email: string;
    password: string;
    confirmPassword: string;
    isRegister: boolean;
  };
  onChange: (field: keyof AuthFormProps["formData"], value: string) => void;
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
          name="email"
          type="email"
          value={email}
          onChange={(e) => onChange("email", e.target.value)}
          placeholder="Email"
          required
          className={css.input}
        />
        <input
          name="password"
          type="password"
          value={password}
          onChange={(e) => onChange("password", e.target.value)}
          placeholder="Пароль"
          required
          className={css.input}
        />
        {isRegister && (
          <input
            name="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => onChange("confirmPassword", e.target.value)}
            placeholder="Підтвердіть пароль"
            required
            className={css.input}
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
