import Aboutimg from "../image/pic.png";
import React from "react";

export default function About() {
  return (
    <div className="py-[80px] bg-white font-sans">
      <div className="container">
        <div className="grid grid-cols-2 gap-[80px] items-center mb-[120px]">
          <div>
            <p className="text-[20px] leading-[1.6] text-gray-700 mb-[32px]">
              Наше приложение помогает организовать задачи, следить за
              прогрессом и достигать целей каждый день — легко, удобно и без
              лишнего хаоса.
            </p>

            <button
              className="
                px-[32px] py-[16px]
                bg-blue-600 hover:bg-blue-700
                text-white text-[18px] font-semibold
                rounded-full
                shadow-[0_10px_25px_rgba(37,99,235,0.3)]
                transition-all duration-300
              "
            >
              перейти к задачам
            </button>
          </div>

          <div className="text-right">
            <img
              src={Aboutimg}
              alt="О приложении"
              className="max-w-full h-auto"
            />
          </div>
        </div>

        <div>
          <h2 className="text-[40px] font-bold text-center text-blue-600 mb-[16px]">
            Наши ценности
          </h2>

          <p className="text-center max-w-[800px] mx-auto mb-[64px]">
            Коротко и ясно о том, что делает наше приложение удобным, полезным и
            незаменимым для вашего ежедневного планирования.
          </p>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[48px]">
            {[
              {
                num: "01.",
                title: "Просто и эффективно",
                text:
                  "Наше приложение объединяет удобство и мощный функционал: создавайте задачи, устанавливайте напоминания и управляйте своим временем.",
              },
              {
                num: "02.",
                title: "Умный трекинг",
                text:
                  "Система отслеживания помогает видеть прогресс, контролировать привычки и структурировать день в одном месте.",
              },
              {
                num: "03.",
                title: "Современный дизайн",
                text:
                  "Интерфейс, который идеально смотрится и работает на любом устройстве — понятно, аккуратно и приятно для глаз.",
              },
              {
                num: "04.",
                title: "Персональные настройки",
                text:
                  "Гибкие категории, напоминания и приоритеты — настройте приложение так, как удобно именно вам.",
              },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-[56px] font-bold">{item.num}</div>
                <h3 className="text-[22px] font-semibold my-[12px]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.6]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
