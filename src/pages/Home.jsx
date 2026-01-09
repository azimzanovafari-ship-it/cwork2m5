import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import React from "react";

const schema = yup
  .object({
    title: yup
      .string()
      .required("Название задачи обязательно")
      .min(3, "Минимум 3 символа"),
    text: yup
      .string()
      .required("Описание обязательно")
      .min(5, "Минимум 5 символов"),
  })
  .required();

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [status, setStatus] = useState("Normal");
  const [editingTask, setEditingTask] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const fetchTasks = () => {
    axios
      .get("http://localhost:5000/tasks")
      .then(({ data }) => setTasks(data))
      .catch(() => toast.error("Не удалось загрузить задачи"));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const onSubmit = async (formData) => {
    try {
      const payload = { ...formData, status };

      if (editingTask) {
        await axios.put(
          `http://localhost:5000/tasks/${editingTask.id}`,
          payload
        );
        toast.success("Задача обновлена");
      } else {
        await axios.post("http://localhost:5000/tasks", payload);
        toast.success("Задача создана");
      }

      fetchTasks();
      reset();
      setStatus("Normal");
      setEditingTask(null);
    } catch {
      toast.error("Ошибка при сохранении задачи");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Удалить эту задачу?")) return;

    await axios.delete(`http://localhost:5000/tasks/${id}`);
    toast.success("Задача удалена");
    fetchTasks();
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    reset({ title: task.title, text: task.text });
    setStatus(task.status || "Normal");
  };

  const priorityClass = (value) =>
    `px-4 py-1 rounded-full border cursor-pointer ${
      status === value
        ? "bg-blue-600 text-white border-blue-600"
        : "border-blue-600"
    }`;

  const statusColor = {
    High: "bg-red-500",
    Middle: "bg-orange-500",
    Normal: "bg-green-500",
  };

  return (
    <div className="container py-10">
      <ToastContainer />

      <h1 className="text-blue-600 text-3xl text-center font-bold">Задачи</h1>
      <h2 className="text-blue-600 text-2xl text-center my-14">Список задач</h2>

      <section className="grid grid-cols-4 gap-[46px] mb-10">
        {tasks.map((task, i) => (
          <div
            key={task.id}
            className="border border-black rounded-[20px] p-4 flex flex-col"
          >
            <div className="flex justify-end mb-2">
              <span
                className={`${statusColor[task.status || "Normal"]} text-white px-6 py-1 rounded-full`}
              >
                {task.status || "Normal"}
              </span>
            </div>

            <h2 className="font-semibold mb-2">
              №{i + 1} {task.title}
            </h2>

            <p className="mb-10">
              {task.text.length > 40
                ? `${task.text.slice(0, 40)}...`
                : task.text}
            </p>

            <div className="px-8 flex flex-col gap-2 mt-auto">
              <Link to={`/detail/${task.id}`}>
                <button className="w-full rounded-full py-1 border">
                  Открыть
                </button>
              </Link>

              <button
                className="rounded-full py-1 border"
                onClick={() => handleEdit(task)}
              >
                Изменить
              </button>

              <button
                className="rounded-full py-1 border"
                onClick={() => handleDelete(task.id)}
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </section>

      <form onSubmit={handleSubmit(onSubmit)}>
        <h3 className="text-xl font-semibold mb-4">
          {editingTask ? "Редактировать задачу" : "Создать задачу"}
        </h3>

        <div className="flex justify-between gap-6">
          <div className="flex flex-col gap-1">
            <label>Название задачи</label>
            <input
              {...register("title")}
              className="border rounded-[20px] px-2 py-1"
            />
            {errors.title && (
              <span className="text-red-500 text-xs">
                {errors.title.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label>Описание</label>
            <input
              {...register("text")}
              className="border rounded-[20px] px-2 py-1"
            />
            {errors.text && (
              <span className="text-red-500 text-xs">
                {errors.text.message}
              </span>
            )}
          </div>

          <div>
            <p className="mb-2">Приоритет</p>
            <div className="flex gap-2 border p-3 rounded-[40px]">
              {["Normal", "Middle", "High"].map((p) => (
                <button
                  key={p}
                  type="button"
                  className={priorityClass(p)}
                  onClick={() => setStatus(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-4 mb-10">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-1 rounded-full bg-blue-600 text-white"
          >
            {editingTask ? "Сохранить изменения" : "Создать задачу"}
          </button>

          {editingTask && (
            <button
              type="button"
              onClick={() => {
                setEditingTask(null);
                reset();
                setStatus("Normal");
              }}
              className="px-4 py-1 rounded-full border"
            >
              Отмена
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
