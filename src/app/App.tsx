import { useEffect, useState } from "react";
import css from "./App.module.css";
import Header from "../components/Header/Header";
import AuthForm from "../components/AuthForm/AuthForm";
import TaskForm from "../components/TaskForm/TaskForm";
import TaskList from "../components/TaskList/TaskList";
import NoTasks from "../components/NoTasks/NoTasks";
import ClearAllButton from "../components/ClearAllButton/ClearAllButton";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase";
import type { User as FirebaseUser } from "firebase/auth";

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [authForm, setAuthForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    isRegister: false,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);
  const [newTask, setNewTask] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");
  const [showClearAllModal, setShowClearAllModal] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleAuthChange = (
    field: keyof typeof authForm,
    value: string | boolean,
  ) => {
    setAuthForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleRegister = () => {
    setAuthForm((prev) => ({ ...prev, isRegister: !prev.isRegister }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const { email, password, confirmPassword, isRegister } = authForm;

    if (!email.trim() || !password.trim()) {
      setError("Заповніть обидва поля!");
      return;
    }

    try {
      if (isRegister) {
        if (!confirmPassword.trim()) {
          setError("Підтвердіть пароль!");
          return;
        }

        if (password !== confirmPassword) {
          setError("Паролі не співпадають!");
          return;
        }

        await createUserWithEmailAndPassword(auth, email, password);
        setSuccess("Реєстрація успішна!");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        setSuccess("Вхід успішний!");
      }

      setAuthForm({
        email: "",
        password: "",
        confirmPassword: "",
        isRegister: false,
      });

      setError("");

      setTimeout(() => setSuccess(""), 2000);
    } catch (err: unknown) {
      let errorMessage = "Щось пішло не так";

      if (err instanceof Error) {
        errorMessage = err.message;
      } else if (typeof err === "object" && err !== null && "code" in err) {
        const e = err as { code: string };
        switch (e.code) {
          case "auth/email-already-in-use":
            errorMessage = "Цей email вже зареєстрований";
            break;
          case "auth/invalid-email":
            errorMessage = "Невірний формат email";
            break;
          case "auth/weak-password":
            errorMessage = "Пароль повинен бути мінімум 6 символів";
            break;
          case "auth/user-not-found":
          case "auth/wrong-password":
            errorMessage = "Невірний email або пароль";
            break;
        }
      }

      setError(errorMessage);
    }
  };

  const addTask = () => {
    if (!newTask.trim()) {
      setError("Введіть завдання!");
      return;
    }

    setError("");
    setIsAdding(true);

    setTimeout(() => {
      setTasks([...tasks, newTask]);
      setNewTask("");
      setIsAdding(false);
    }, 300);
  };

  const startEditing = (index: number, text: string) => {
    setEditingIndex(index);
    setEditingText(text);
  };

  const saveEdit = () => {
    if (editingIndex !== null && editingText.trim()) {
      const updatedTasks = [...tasks];
      updatedTasks[editingIndex] = editingText.trim();
      setTasks(updatedTasks);
    }
    setEditingIndex(null);
    setEditingText("");
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditingText("");
  };

  useEffect(() => {
    if (!user) return;

    const savedTasks = localStorage.getItem("tasks");
    if (!savedTasks) return;

    try {
      const parsed: unknown = JSON.parse(savedTasks);

      const isStringArray = (arr: unknown): arr is string[] =>
        Array.isArray(arr) && arr.every((item) => typeof item === "string");

      if (isStringArray(parsed)) {
        setTasks(parsed);
      } else {
        setTasks([]);
      }
    } catch (e) {
      console.error("Помилка парсингу завдань:", e);
      setTasks([]);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, user]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className={css.container}>
      <Header />

      <main className={css.main}>
        {loading ? (
          <div className={css.loader}>Завантаження...</div>
        ) : user === null ? (
          <AuthForm
            formData={authForm}
            onChange={handleAuthChange}
            onToggleRegister={toggleRegister}
            onSubmit={handleSubmit}
            error={error}
            success={success}
          />
        ) : (
          <div className={css.loggedIn}>
            <h2>Твої завдання</h2>

            <TaskForm
              newTask={newTask}
              setNewTask={setNewTask}
              addTask={addTask}
              isAdding={isAdding}
              error={error}
            />

            {tasks.length === 0 ? (
              <NoTasks />
            ) : (
              <TaskList
                tasks={tasks}
                setTasks={setTasks}
                startEditing={startEditing}
                editingIndex={editingIndex}
                editingText={editingText}
                setEditingText={setEditingText}
                saveEdit={saveEdit}
                cancelEdit={cancelEdit}
              />
            )}

            {tasks.length > 0 && (
              <ClearAllButton
                onClick={() => setShowClearAllModal(true)}
                className={css.clearAllBtn}
              />
            )}

            <button
              className={`${css.btn} ${css.btnLogout}`}
              onClick={async () => {
                await signOut(auth);
                setSuccess("");
                setError("");
              }}
            >
              Вийти
            </button>

            {showClearAllModal && (
              <div className={css.modalOverlay}>
                <div className={css.modal}>
                  <h3>Очистити весь список?</h3>
                  <p>Це видалить усі завдання назавжди.</p>
                  <div className={css.modalButtons}>
                    <button
                      className={css.cancelBtn}
                      onClick={() => setShowClearAllModal(false)}
                    >
                      Скасувати
                    </button>
                    <button
                      className={css.deleteConfirmBtn}
                      onClick={() => {
                        setTasks([]);
                        localStorage.removeItem("tasks");
                        setShowClearAllModal(false);
                      }}
                    >
                      Очистити все
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
