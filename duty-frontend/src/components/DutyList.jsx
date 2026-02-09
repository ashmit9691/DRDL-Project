import React, { useEffect, useState } from "react";

function formatDateLocal(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function DutyCarousel() {
  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH ================= */
  useEffect(() => {
    fetch("http://localhost:8080/duties")
      .then((res) => res.json())
      .then((data) => {
        const todayObj = new Date();
        const tomorrowObj = new Date();
        tomorrowObj.setDate(todayObj.getDate() + 1);

        const today = formatDateLocal(todayObj);
        const tomorrow = formatDateLocal(tomorrowObj);

        /* ===== FILTER ===== */
        const filtered = data.filter((d) => {
          const validDate =
            d.dutyDate === today || d.dutyDate === tomorrow;

          const validGate =
            d.dutyPoint === "DRDL Gate" ||
            d.dutyPoint === "PJ10 Gate";

          // ❌ NO PJ10 NIGHT
          if (d.dutyPoint === "PJ10 Gate" && d.dutyShift === "Night")
            return false;

          return validDate && validGate;
        });

        /* ===== SORT ORDER ===== */
        const gateOrder = {
          "DRDL Gate": 1,
          "PJ10 Gate": 2,
        };

        const shiftOrder = {
          Morning: 1,
          Night: 2,
        };

        filtered.sort((a, b) => {
          // 1️⃣ Date: Today → Tomorrow
          if (a.dutyDate !== b.dutyDate) {
            return new Date(a.dutyDate) - new Date(b.dutyDate);
          }

          // 2️⃣ Gate: DRDL → PJ10
          if (gateOrder[a.dutyPoint] !== gateOrder[b.dutyPoint]) {
            return gateOrder[a.dutyPoint] - gateOrder[b.dutyPoint];
          }

          // 3️⃣ Shift: Morning → Night
          return shiftOrder[a.dutyShift] - shiftOrder[b.dutyShift];
        });

        setCards(filtered);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  /* ================= CAROUSEL ================= */
  useEffect(() => {
    if (!cards.length) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % cards.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [cards]);

  /* ================= STATES ================= */
  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
        Loading duties...
      </div>
    );

  if (!cards.length)
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        No duty for today or tomorrow
      </div>
    );

  const duty = cards[index];

  /* ================= IMAGE ================= */
  const getImage = (persNo) =>
    persNo
      ? `http://localhost:3000/officers/${persNo}.png`
      : `http://localhost:3000/officers/default.png`;

  const timingText =
    duty.dutyShift === "Morning"
      ? "0840 – 2040 hrs"
      : "2040 – 0840 hrs";

  /* ================= UI ================= */
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-8">

        {/* HEADER */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-800">
            Duty Officer of {duty.dutyPoint.replace(" Gate", "")}
          </h2>
          <p className="text-lg font-semibold text-gray-600 mt-2">
            {duty.dutyDate} • {duty.dutyDay}
          </p>
        </div>

        {/* WORKING */}
        <div className="flex items-center gap-6 bg-gray-50 rounded-2xl p-5 mb-6">
          <img
            src={getImage(duty.workingPersNo)}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "http://localhost:3000/officers/default.png";
            }}
            className="w-24 h-24 rounded-full object-cover bg-gray-200"
            alt=""
          />
          <div>
            <p className="text-2xl font-bold text-gray-800">
              Shri {duty.workingOfficerName}
            </p>
            <p className="text-sm text-gray-600">
              {duty.workingDirectorate} • {timingText}
            </p>
          </div>
        </div>

        {/* STANDBY */}
        <div className="flex items-center gap-6 bg-gray-50 rounded-2xl p-5">
          <img
            src={getImage(duty.standbyPersNo)}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "http://localhost:3000/officers/default.png";
            }}
            className="w-24 h-24 rounded-full object-cover bg-gray-200"
            alt=""
          />
          <div>
            <p className="text-2xl font-bold text-gray-800">
              Shri {duty.standbyOfficerName}
            </p>
            <p className="text-sm text-gray-600">
              {duty.standbyDirectorate} • {timingText}
            </p>
          </div>
        </div>

        {/* CONTROLS */}
        <div className="flex justify-between mt-8">
          <button
            onClick={() =>
              setIndex((i) => (i === 0 ? cards.length - 1 : i - 1))
            }
            className="px-5 py-2 bg-gray-800 text-white rounded-xl hover:bg-gray-700"
          >
            ◀ Prev
          </button>

          <button
            onClick={() =>
              setIndex((i) => (i + 1) % cards.length)
            }
            className="px-5 py-2 bg-gray-800 text-white rounded-xl hover:bg-gray-700"
          >
            Next ▶
          </button>
        </div>

      </div>
    </div>
  );
}

export default DutyCarousel;
