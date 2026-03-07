// src/app/App.tsx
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
import type { AuthFormData } from "../types/types";
import type { User as FirebaseUser } from "firebase/auth";

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [authForm, setAuthForm] = useState<AuthFormData>({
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

  const handleAuthChange = (field: keyof AuthFormData, value: string) => {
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
      setTimeout(() => setSuccess(""), 2000);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else if (typeof err === "object" && err !== null && "code" in err) {
        const e = err as { code: string };
        switch (e.code) {
          case "auth/email-already-in-use":
            setError("Цей email вже зареєстрований");
            break;
          case "auth/invalid-email":
            setError("Невірний формат email");
            break;
          case "auth/weak-password":
            setError("Пароль повинен бути мінімум 6 символів");
            break;
          case "auth/user-not-found":
          case "auth/wrong-password":
            setError("Невірний email або пароль");
            break;
          default:
            setError("Щось пішло не так");
        }
      }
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
      setTasks((prev) => [...prev, newTask]);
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
      setTasks((prev) =>
        prev.map((t, i) => (i === editingIndex ? editingText.trim() : t)),
      );
    }
    setEditingIndex(null);
    setEditingText("");
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditingText("");
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    const savedTasks = localStorage.getItem("tasks");
    if (!savedTasks) return;

    try {
      const parsed: unknown = JSON.parse(savedTasks);
      if (Array.isArray(parsed)) {
        const stringTasks = parsed.filter(
          (item): item is string => typeof item === "string",
        );
        setTimeout(() => setTasks(stringTasks), 0); // <-- відкладено
      } else {
        setTimeout(() => setTasks([]), 0);
      }
    } catch {
      setTimeout(() => setTasks([]), 0);
    }
  }, [user]);

  useEffect(() => {
    if (user) localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks, user]);

  return (
    <div className={css.container}>
      <Header />
      <main className={css.main}>
        {loading ? (
          <div className={css.loader}>Завантаження...</div>
        ) : !user ? (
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
                setError("");
                setSuccess("");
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
