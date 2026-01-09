import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import React from "react";

export default function Detail() {
  const [task, setTask] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:5000/tasks/${id}`)
      .then(({ data }) => setTask(data))
      .catch((e) => console.log(e));
  }, [id]);

  const statusClasses = {
    High: "bg-red-500",
    Middle: "bg-orange-500",
    Low: "bg-green-500",
  };

  return (
    <div className="container py-[40px]">
      <p
        onClick={() => navigate(-1)}
        className="cursor-pointer text-blue-600 mb-[36px] hover:underline"
      >
        ← Назад
      </p>

      <div className="flex items-center gap-[70px] mb-[24px]">
        <h1 className="text-[32px] font-bold">{task?.title}</h1>

        {task?.status && (
          <span
            className={`
              ${statusClasses[task.status] || "bg-gray-400"}
              text-white
              px-[24px] py-[4px]
              rounded-full
              text-[14px]
              font-semibold
            `}
          >
            {task.status}
          </span>
        )}
      </div>

      <p className="text-gray-700 leading-[1.6]">
        {task?.text}
      </p>
    </div>
  );
}
