/* Hábito final behavior polish: icon assets, water celebration, open-app alarms, and bottom save feedback. */
const iconLibrary = {
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
      meditation: '<path d="M12 4c2.5 2.1 3.8 4.2 3.8 6.2a3.8 3.8 0 0 1-7.6 0C8.2 8.2 9.5 6.1 12 4Z"/><path d="M6 19c1.8-2 3.8-3 6-3s4.2 1 6 3"/><path d="M9.8 11c1.1 1.1 3.3 1.1 4.4 0"/>',
      book: '<path d="M6.8 5.5h6.7a3.2 3.2 0 0 1 3.2 3.2v9.8h-6.7a3.2 3.2 0 0 1-3.2-3.2V5.5Z"/><path d="M10 9h4M10 12h4M10 15h3"/>',
      dumbbell: '<path d="M6 10h12M8 8v8M16 8v8M4 12.5v1M20 12.5v1"/><circle cx="5.5" cy="13" r="1"/><circle cx="18.5" cy="13" r="1"/>',
      sparkle: '<path d="M12 4c.8 3 2.3 4.5 5.2 5.2-2.9.8-4.4 2.3-5.2 5.2-.8-2.9-2.3-4.4-5.2-5.2C9.7 8.5 11.2 7 12 4Z"/><path d="M18 15l.7 1.7 1.7.7-1.7.7L18 20l-.7-1.9-1.7-.7 1.7-.7L18 15Z"/>',
      bowl: '<path d="M6 10h12l-1.2 8H7.2L6 10Z"/><path d="M8 7.5c1.5-1 2.8-1 4 0 1.2-1 2.6-1 4 0"/><path d="M8.8 13h6.4"/>',
      cup: '<path d="M7 6h10v5.2a5 5 0 0 1-10 0V6Z"/><path d="M5 19h14M10 15.7V19M14 15.7V19"/><path d="M17 8.5h2a2 2 0 0 1 0 4h-2"/>',
      drop: '<path d="M12 3.8s5.2 5.4 5.2 9.5a5.2 5.2 0 0 1-10.4 0C6.8 9.2 12 3.8 12 3.8Z"/>',
      bottle: '<path d="M9.5 7h5v2.4l1.5 1.8v7.3a2.2 2.2 0 0 1-2.2 2.2h-3.6A2.2 2.2 0 0 1 8 18.5v-7.3l1.5-1.8V7Z"/><path d="M10 4.5h4M8 14h8"/>',
      heart: '<path d="M12 20s-7-4.2-7-10a3.8 3.8 0 0 1 6.8-2.3A3.8 3.8 0 0 1 18.6 10C18.6 15.8 12 20 12 20Z"/>',
      walk: '<path d="M13 5.2a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"/><path d="M10.7 8l-1.2 4 3.3 1.7M12.8 9.2l2.2 2.1M10.5 13.2l-2.1 5.3M13.2 14l2.5 4.5"/>',
      moon: '<path d="M17.5 16.8A7 7 0 0 1 8 7.3 7.2 7.2 0 1 0 17.5 16.8Z"/><path d="M18.5 6l.5 1 .9.4-.9.4-.5 1-.4-1-.9-.4.9-.4.4-1Z"/>',
      target: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/><path d="M16.5 7.5 20 4M19 4h1v1"/>',
      notebook: '<path d="M8 5.5h8.5v13H8a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z"/><path d="M9.5 9h4M9.5 12h4M9.5 15h3M6 8h-1M6 12h-1M6 16h-1"/>',
      branch: '<path d="M6 19c5-4 8.2-8.5 10-14"/><path d="M10 14c-2.8-.3-4.4-1.5-5-3.8M13.5 10c2.6-.1 4.4-1.3 5.3-3.6"/>',
      check: '<circle cx="12" cy="12" r="8"/><path d="M8.5 12.2l2.1 2.1 4.8-5"/>',
      calendar: '<path d="M6 6.5h12v12H6z"/><path d="M8.5 4.5v4M15.5 4.5v4M6 10h12"/>',
      clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.8v4.5l3 1.8"/>',
      bell: '<path d="M7 17h10l-1.2-1.8V11a3.8 3.8 0 0 0-7.6 0v4.2L7 17Z"/><path d="M10 19a2.3 2.3 0 0 0 4 0"/>',
      chart: '<path d="M5 18h14"/><path d="M7 15l3-3 3 2 4-6"/><path d="M7 15v3M10 12v6M13 14v4M17 8v10"/>',
      laptop: '<path d="M7 7h10v7H7z"/><path d="M5 18h14l-2-4H7l-2 4Z"/>',
      list: '<path d="M8 7h10M8 12h10M8 17h10"/><path d="M5 7h.1M5 12h.1M5 17h.1"/>',
      home: '<path d="M5 11.5 12 6l7 5.5V19H7v-7.5Z"/><path d="M10 19v-5h4v5"/>',
      coin: '<circle cx="12" cy="12" r="7"/><path d="M12 8v8M14.2 9.2c-1.7-.8-4.2-.3-4.2 1.3 0 2.2 4.4 1 4.4 3.2 0 1.6-2.5 2.1-4.5 1.2"/>',
      flower: '<path d="M12 4c1.6 2.2 1.4 3.8.1 4.8 1.9-.9 3.4-.4 4.8 1.9-2.6.8-4.1.1-4.8-1.4.3 2-.6 3.3-3.2 4.1-.1-2.7.7-4.1 2.4-4.5-2-.2-3.1-1.4-3.2-4.1 2.6.8 3.5 2.1 3.2 4.1C10.1 7.8 10.5 6.2 12 4Z"/>',
      cloud: '<path d="M9.6 17.5h7.5a4 4 0 0 0 .4-8 5.2 5.2 0 0 0-9.8-1.6A4.8 4.8 0 0 0 9.6 17.5Z"/><path d="M10 13c.8.8 2.8.8 3.6 0"/>',
      candle: '<path d="M9 10h6v9H9z"/><path d="M12 4s2.2 2.1 2.2 3.8A2.2 2.2 0 0 1 12 10a2.2 2.2 0 0 1-2.2-2.2C9.8 6.1 12 4 12 4Z"/>',
      leaf: '<path d="M5.5 15.8C7.5 8.5 13 5 19 5c0 6-3.5 11.5-10.8 13.5"/><path d="M5 19c3.2-4.8 7.4-8 12.5-10"/>',
      pencil: '<path d="M5 18.5l1.1-4.2L16.4 4l3.1 3.1L9.2 17.4 5 18.5Z"/><path d="M14.5 5.9l3.1 3.1"/>'
    };

    // Branding icon assets selected from the user's new icon ZIP. SVG fallbacks stay available for older saved habits.
    const iconAssets = {
      sun: "assets/icons/sun.png",
      meditation: "assets/icons/meditation.png",
      book: "assets/icons/book.png",
      dumbbell: "assets/icons/dumbbell.png",
      sparkle: "assets/icons/sparkle.png",
      bowl: "assets/icons/meal.png",
      cup: "assets/icons/glass.png",
      drop: "assets/icons/drop.png",
      bottle: "assets/icons/bottle.png",
      heart: "assets/icons/heart.png",
      moon: "assets/icons/moon.png",
      target: "assets/icons/target.png",
      notebook: "assets/icons/notebook.png",
      branch: "assets/icons/growth.png",
      check: "assets/icons/check.png",
      calendar: "assets/icons/calendar.png",
      bell: "assets/icons/bell.png",
      chart: "assets/icons/chart.png",
      list: "assets/icons/list.png",
      home: "assets/icons/home.png",
      protein: "assets/icons/protein.png",
      water: "assets/icons/water.png",
      stats: "assets/icons/stats.png",
      lock: "assets/icons/lock.png",
      gift: "assets/icons/gift.png"
    };

    const defaultHabitDefs = [
      { id: "levantarme", name: "Levantarme", icon: "sun", category: "Inicio con intención" },
      { id: "meditar", name: "Meditar", icon: "meditation", category: "Calma mental" },
      { id: "leer", name: "Leer", icon: "book", category: "Crecimiento personal" },
      { id: "gym", name: "Gym", icon: "dumbbell", category: "Movimiento" },
      { id: "destreza", name: "Desarrollar Destreza", icon: "sparkle", category: "Aprendizaje aplicado" },
      { id: "almorzar", name: "Almorzar", icon: "bowl", category: "Nutrición" },
      { id: "cenar", name: "Cenar", icon: "cup", category: "Cierre del día" }
    ];

    const motivationMessages = [
      "Primer paso listo. Sigue suave.",
      "Respira. Ya ganaste claridad.",
      "Tu mente agradece este ratito.",
      "Movimiento hecho. Qué poder.",
      "Aprendizaje sumado. Vas creciendo.",
      "Nutrición marcada. Bien por ti.",
      "Cierre cumplido. Descansa en paz."
    ];

    const proteinMultipliers = {
      maintain: 0.8,
      gain: 1,
      recomp: 0.9
    };

    const storageKey = "ritualDiarioData";
    const API_URL = "https://script.google.com/macros/s/AKfycbx2iCSAn8gAfo4oHiTCsvE7DfS6dS5BVsvGXzstggIFHqQSUosbrugXgyvdNEoIR5J6ww/exec";
    const USER_ID = "ashley";
    const todayKey = toKey(new Date());
    const mlPerCup = 237;
    const dayLabels = ["L", "M", "X", "J", "V", "S", "D"];
    const dayNames = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
    let data = loadData();
    let lastMotivation = "";
    let activeAlarmHabit = "";
    let editingHabitId = "";
    let selectedHabitIcon = "sun";
    let previousHabitPercent = 0;
    let previousWaterPercent = null;
    let alarmAudioContext = null;
    const firedAlarmKeys = new Set();

    const els = {
      dateLabel: document.getElementById("dateLabel"),
      dailyPercent: document.getElementById("dailyPercent"),
      doneCount: document.getElementById("doneCount"),
      totalHabits: document.getElementById("totalHabits"),
      dailyMessage: document.getElementById("dailyMessage"),
      progressRing: document.getElementById("progressRing"),
      habitSummary: document.getElementById("habitSummary"),
      habitList: document.getElementById("habitList"),
      newHabitBtn: document.getElementById("newHabitBtn"),
      syncCard: document.getElementById("syncCard"),
      habitModalTitle: document.getElementById("habitModalTitle"),
      habitIconPreview: document.getElementById("habitIconPreview"),
      habitNameInput: document.getElementById("habitNameInput"),
      habitCategoryInput: document.getElementById("habitCategoryInput"),
      habitIconGrid: document.getElementById("habitIconGrid"),
      habitAlarmEnabled: document.getElementById("habitAlarmEnabled"),
      habitAlarmTime: document.getElementById("habitAlarmTime"),
      habitDays: document.getElementById("habitDays"),
      saveHabitBtn: document.getElementById("saveHabitBtn"),
      syncSheetsBtn: document.getElementById("syncSheetsBtn"),
      syncStatus: document.getElementById("syncStatus"),
      waterSummary: document.getElementById("waterSummary"),
      waterGoalMl: document.getElementById("waterGoalMl"),
      waterTakenMl: document.getElementById("waterTakenMl"),
      waterLeftMl: document.getElementById("waterLeftMl"),
      waterPercent: document.getElementById("waterPercent"),
      bottleLiquid: document.getElementById("bottleLiquid"),
      bottleLeft: document.getElementById("bottleLeft"),
      bottleTaken: document.getElementById("bottleTaken"),
      modalBottleLiquid: document.getElementById("modalBottleLiquid"),
      modalBottleLeft: document.getElementById("modalBottleLeft"),
      waterAddAmount: document.getElementById("waterAddAmount"),
      waterGoalCupsInput: document.getElementById("waterGoalCupsInput"),
      waterGoalPreview: document.getElementById("waterGoalPreview"),
      waterPresets: document.getElementById("waterPresets"),
      cups: document.getElementById("cups"),
      waterNote: document.getElementById("waterNote"),
      addWaterBtn: document.getElementById("addWaterBtn"),
      openWaterModal: document.getElementById("openWaterModal"),
      waterGoalBtn: document.getElementById("waterGoalBtn"),
      confirmAddWater: document.getElementById("confirmAddWater"),
      saveWaterGoal: document.getElementById("saveWaterGoal"),
      alarmModal: document.getElementById("alarmModal"),
      alarmHabitName: document.getElementById("alarmHabitName"),
      alarmEnabled: document.getElementById("alarmEnabled"),
      alarmTime: document.getElementById("alarmTime"),
      alarmDays: document.getElementById("alarmDays"),
      saveAlarm: document.getElementById("saveAlarm"),
      notificationNotice: document.getElementById("notificationNotice"),
      alarmBanner: document.getElementById("alarmBanner"),
      alarmBannerTitle: document.getElementById("alarmBannerTitle"),
      alarmBannerText: document.getElementById("alarmBannerText"),
      dismissAlarm: document.getElementById("dismissAlarm"),
      proteinWeight: document.getElementById("proteinWeight"),
      proteinGoal: document.getElementById("proteinGoal"),
      proteinGrams: document.getElementById("proteinGrams"),
      proteinDone: document.getElementById("proteinDone"),
      proteinSummary: document.getElementById("proteinSummary"),
      weeklyHabits: document.getElementById("weeklyHabits"),
      monthlyHabits: document.getElementById("monthlyHabits"),
      weeklyWater: document.getElementById("weeklyWater"),
      proteinDays: document.getElementById("proteinDays"),
      streakDays: document.getElementById("streakDays"),
      historyDays: document.getElementById("historyDays")
    };

    function toKey(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    }

    function addDays(date, amount) {
      const next = new Date(date);
      next.setDate(next.getDate() + amount);
      return next;
    }

    function blankDay() {
      return {
        habits: {},
        completedHabits: {},
        waterCups: 0,
        proteinWeight: "",
        proteinGoal: "maintain",
        proteinDone: false
      };
    }

    function getDay(key = todayKey) {
      if (!data.days[key]) {
        data.days[key] = blankDay();
      }
      ensureHabitsData();
      migrateHabitNames(data.days[key]);
      return data.days[key];
    }

    function ensureHabitsData() {
      data.habitsList = Array.isArray(data.habitsList) && data.habitsList.length
        ? data.habitsList
        : defaultHabitDefs.map((habit) => ({
          ...habit,
          reminder: { enabled: false, time: "08:00", days: [] },
          createdAt: new Date().toISOString()
        }));
      data.habitsList.forEach((habit) => {
        habit.reminder = habit.reminder || { enabled: false, time: "08:00", days: [] };
        habit.icon = habit.icon || "check";
        habit.category = habit.category || "";
      });
    }

    function habitDefs() {
      ensureHabitsData();
      return data.habitsList;
    }

    function migrateHabitNames(day) {
      if (!day.habits) {
        day.habits = {};
      }
      if (!day.completedHabits) {
        day.completedHabits = {};
      }
      if (!day.alarms) {
        day.alarms = {};
      }
      if (!day.waterGoalCups) {
        day.waterGoalCups = data.waterGoalCups || 8;
      }
      if (day.habits["Ir al gym"] && !day.habits.Gym) {
        day.habits.Gym = true;
      }
      if (day.habits["Desarrollar destrezas de AI"] && !day.habits["Desarrollar Destreza"]) {
        day.habits["Desarrollar Destreza"] = true;
      }
      data.alarms = { ...(data.alarms || {}), ...(day.alarms || {}) };
      habitDefs().forEach((habit) => {
        if (day.habits[habit.name] && !day.completedHabits[habit.id]) {
          day.completedHabits[habit.id] = true;
        }
        if (data.alarms[habit.name] && !habit.reminder.enabled) {
          const oldAlarm = data.alarms[habit.name];
          habit.reminder = {
            enabled: oldAlarm.enabled,
            time: oldAlarm.time || "08:00",
            days: (oldAlarm.days || []).map((item) => typeof item === "number" ? dayLabels[item] : item)
          };
        }
      });
    }

    function loadData() {
      try {
        const stored = JSON.parse(localStorage.getItem(storageKey));
        if (stored && stored.days) {
          stored.waterGoalCups = stored.waterGoalCups || 8;
          stored.alarms = stored.alarms || {};
          stored.habitsList = stored.habitsList || null;
          stored.pendingSync = stored.pendingSync ?? false;
          stored.lastSyncAt = stored.lastSyncAt || "";
          stored.waterEntries = stored.waterEntries || [];
          stored.habitCompletionTimes = stored.habitCompletionTimes || {};
          return stored;
        }
      } catch (error) {
        console.warn("No se pudo leer localStorage", error);
      }
      return { days: {}, waterGoalCups: 8, alarms: {}, habitsList: null, pendingSync: false, lastSyncAt: "", waterEntries: [], habitCompletionTimes: {} };
    }

    function saveData() {
      localStorage.setItem(storageKey, JSON.stringify(data));
    }

    function showSoftSparkles(origin = els.syncSheetsBtn) {
      const burst = document.createElement("div");
      const rect = origin?.getBoundingClientRect?.() || { left: window.innerWidth / 2, top: window.innerHeight - 90, width: 1, height: 1 };
      burst.className = "sparkle-burst";
      for (let index = 0; index < 18; index += 1) {
        const dot = document.createElement("i");
        const angle = (Math.PI * 2 * index) / 18;
        const distance = 38 + Math.random() * 34;
        dot.style.left = `${rect.left + rect.width / 2}px`;
        dot.style.top = `${rect.top + rect.height / 2}px`;
        dot.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
        dot.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
        dot.style.background = index % 3 === 0 ? "#A3B18A" : index % 3 === 1 ? "#F7AFAF" : "#D1BFAE";
        burst.appendChild(dot);
      }
      document.body.appendChild(burst);
      setTimeout(() => burst.remove(), 1300);
    }

    function showSavedFeedback() {
      // Save feedback: quick, soft sparkles around the moved bottom sync button.
      els.syncCard?.classList.remove("saved");
      void els.syncCard?.offsetWidth;
      els.syncCard?.classList.add("saved");
      showSoftSparkles(els.syncSheetsBtn);
      setTimeout(() => els.syncCard?.classList.remove("saved"), 1400);
    }

    function markPendingSync() {
      data.pendingSync = true;
      updateSyncStatus("Pendiente de sincronizar");
    }

    function updateSyncStatus(message) {
      if (els.syncStatus) {
        els.syncStatus.textContent = message;
      }
    }

    function waterGoalCups(day) {
      return Math.max(1, Number(data.waterGoalCups || day.waterGoalCups) || 8);
    }

    function waterGoalMl(day) {
      return waterGoalCups(day) * mlPerCup;
    }

    function waterTakenMl(day) {
      return Math.min(Number(day.waterCups) || 0, waterGoalCups(day)) * mlPerCup;
    }

    function formatMl(value) {
      return `${Math.max(0, Math.round(value))} ml`;
    }

    function proteinGoalGrams(day) {
      const weight = Number(day.proteinWeight);
      const multiplier = proteinMultipliers[day.proteinGoal] || proteinMultipliers.maintain;
      return weight > 0 ? Math.round(weight * multiplier) : 0;
    }

    function habitPercent(day) {
      const list = habitDefs();
      const done = list.filter((habit) => day.completedHabits?.[habit.id]).length;
      return list.length ? Math.round((done / list.length) * 100) : 0;
    }

    function isCompleteDay(day) {
      const waterGoal = waterGoalCups(day);
      return habitPercent(day) === 100 && waterGoal > 0 && day.waterCups >= waterGoal && day.proteinDone;
    }

    function averageHabitPercent(daysBack) {
      let total = 0;
      for (let index = 0; index < daysBack; index += 1) {
        const key = toKey(addDays(new Date(), -index));
        total += habitPercent(data.days[key] || blankDay());
      }
      return Math.round(total / daysBack);
    }

    function averageWaterCups(daysBack) {
      let total = 0;
      for (let index = 0; index < daysBack; index += 1) {
        const key = toKey(addDays(new Date(), -index));
        total += Number((data.days[key] || blankDay()).waterCups) || 0;
      }
      return (total / daysBack).toFixed(1).replace(".0", "");
    }

    function proteinDaysThisMonth() {
      const now = new Date();
      const prefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-`;
      return Object.entries(data.days).filter(([key, day]) => key.startsWith(prefix) && day.proteinDone).length;
    }

    function completeStreak() {
      let streak = 0;
      let cursor = new Date();
      while (true) {
        const key = toKey(cursor);
        const day = data.days[key];
        if (!day || !isCompleteDay(day)) {
          break;
        }
        streak += 1;
        cursor = addDays(cursor, -1);
      }
      return streak;
    }

    function renderHabits() {
      const day = getDay();
      els.habitList.innerHTML = "";
      habitDefs().forEach((habit, index) => {
        const shell = document.createElement("div");
        const button = document.createElement("button");
        const menu = document.createElement("div");
        const alarm = habit.reminder || { enabled: false, time: "08:00", days: [] };
        const complete = Boolean(day.completedHabits?.[habit.id]);
        shell.className = "habit-shell";
        menu.className = "habit-menu";
        menu.innerHTML = `
          <button class="habit-action edit-btn" type="button">Editar hábito</button>
          <button class="habit-action alarm-btn" type="button">Configurar alarma</button>
          <button class="habit-action delete-btn" type="button">Eliminar</button>
        `;
        button.className = `habit ${complete ? "done" : ""}`;
        button.type = "button";
        button.innerHTML = `
          <span class="habit-art" aria-hidden="true">
            ${iconGraphic(habit.icon, "habit-icon")}
          </span>
          <span class="habit-copy">
            <strong>${habit.name}</strong>
            <small>${habit.category || "Hábito diario"}</small>
            ${alarm.enabled ? `<span class="alarm-meta"><img src="${iconAssets.bell}" alt="">${alarm.time} · ${(alarm.days || []).join(" ") || "L M X J V S D"}</span>` : ""}
          </span>
          <span class="check" aria-hidden="true">✓</span>
          <span class="more-btn" aria-label="Más opciones">⋯</span>
        `;
        button.querySelector(".more-btn").addEventListener("click", (event) => {
          event.stopPropagation();
          document.querySelectorAll(".habit-shell").forEach((item) => {
            if (item !== shell) item.classList.remove("menu-open");
          });
          shell.classList.toggle("menu-open");
        });
        button.addEventListener("click", (event) => {
          if (event.target.closest(".more-btn")) {
            return;
          }
          const next = !day.completedHabits[habit.id];
          day.completedHabits[habit.id] = next;
          day.habits[habit.name] = next;
          data.habitCompletionTimes[todayKey] = data.habitCompletionTimes[todayKey] || {};
          data.habitCompletionTimes[todayKey][habit.id] = next ? new Date().toISOString() : "";
          lastMotivation = next
            ? (motivationMessages[index] || "Un paso más. Vas muy bien.")
            : "Sin presión. Puedes retomarlo.";
          markPendingSync();
          saveData();
          render();
        });
        menu.querySelector(".alarm-btn").addEventListener("click", () => {
          shell.classList.remove("menu-open");
          openAlarmModal(habit.id);
        });
        menu.querySelector(".edit-btn").addEventListener("click", () => {
          shell.classList.remove("menu-open");
          openHabitModal(habit.id);
        });
        menu.querySelector(".delete-btn").addEventListener("click", () => {
          data.habitsList = habitDefs().filter((item) => item.id !== habit.id);
          delete day.completedHabits[habit.id];
          markPendingSync();
          saveData();
          render();
        });
        shell.appendChild(menu);
        shell.appendChild(button);
        els.habitList.appendChild(shell);
      });
    }

    function renderWater() {
      const day = getDay();
      const goal = waterGoalCups(day);
      day.waterCups = Math.min(Number(day.waterCups) || 0, goal || 0);
      const goalMl = waterGoalMl(day);
      const takenMl = waterTakenMl(day);
      const leftMl = Math.max(0, goalMl - takenMl);
      const percent = goalMl ? Math.min(100, Math.round((takenMl / goalMl) * 100)) : 0;
      if (previousWaterPercent !== null && percent === 100 && previousWaterPercent < 100) {
        launchConfetti(22);
        showSoftSparkles(els.openWaterModal);
      }
      previousWaterPercent = percent;

      els.waterSummary.textContent = `${day.waterCups} de ${goal} vasos`;
      els.waterGoalMl.textContent = formatMl(goalMl);
      els.waterTakenMl.textContent = formatMl(takenMl);
      els.waterLeftMl.textContent = formatMl(leftMl);
      els.waterPercent.textContent = `${percent}%`;
      els.bottleLiquid.style.height = `${percent}%`;
      els.modalBottleLiquid.style.height = `${percent}%`;
      els.bottleLeft.textContent = formatMl(leftMl);
      els.modalBottleLeft.textContent = formatMl(leftMl);
      els.bottleTaken.textContent = `${formatMl(takenMl)} tomados`;
      els.waterNote.textContent = `Meta: ${goal} vasos de 8 oz (${formatMl(goalMl)}).`;
      els.cups.innerHTML = "";

      for (let index = 1; index <= goal; index += 1) {
        const cup = document.createElement("button");
        cup.className = `cup ${index <= day.waterCups ? "filled" : ""}`;
        cup.type = "button";
        cup.innerHTML = `
          <svg class="cup-svg" viewBox="0 0 56 72" aria-hidden="true">
            <defs>
              <clipPath id="glassClip${index}">
                <path d="M13 9h30l-3.1 51.5A7 7 0 0 1 32.9 67h-9.8a7 7 0 0 1-7-6.5L13 9Z"/>
              </clipPath>
            </defs>
            <path class="glass-body" d="M13 9h30l-3.1 51.5A7 7 0 0 1 32.9 67h-9.8a7 7 0 0 1-7-6.5L13 9Z"/>
            <g clip-path="url(#glassClip${index})">
              <rect class="water-fill" x="12" y="26" width="32" height="42" rx="4"/>
              <path class="water-wave" d="M12 30c4-2.3 7.5-2.3 11.5 0s7.7 2.3 11.5 0 6.2-2.1 9 0v9H12v-9Z"/>
              <path class="glass-shine" d="M18 14h5l-1.4 43h-4.1L18 14Z"/>
            </g>
            <text class="cup-number" x="28" y="48" text-anchor="middle">${index}</text>
          </svg>
        `;
        cup.setAttribute("aria-label", `Vaso ${index}`);
        cup.addEventListener("click", () => {
          const previous = Number(day.waterCups) || 0;
          day.waterCups = index === day.waterCups ? index - 1 : index;
          const delta = day.waterCups - previous;
          if (delta > 0) {
            data.waterEntries = data.waterEntries || [];
            data.waterEntries.push({
              date: todayKey,
              amount_ml: delta * mlPerCup,
              glasses_added: delta,
              entry_time: new Date().toISOString()
            });
          }
          markPendingSync();
          saveData();
          render();
        });
        els.cups.appendChild(cup);
      }
    }

    function renderProtein() {
      const day = getDay();
      const grams = proteinGoalGrams(day);
      els.proteinWeight.value = day.proteinWeight;
      els.proteinGoal.value = day.proteinGoal;
      els.proteinGrams.textContent = `${grams} g`;
      els.proteinSummary.textContent = day.proteinDone ? "Cumplido" : "Pendiente";
      els.proteinDone.classList.toggle("done", day.proteinDone);
      els.proteinDone.textContent = day.proteinDone ? "Proteína cumplida" : "Cumplí hoy";
    }

    function renderProgress() {
      const day = getDay();
      const list = habitDefs();
      const done = list.filter((habit) => day.completedHabits?.[habit.id]).length;
      const percent = habitPercent(day);
      if (percent === 100 && previousHabitPercent < 100) {
        launchConfetti();
      }
      previousHabitPercent = percent;
      els.dailyPercent.textContent = `${percent}%`;
      els.doneCount.textContent = done;
      els.totalHabits.textContent = list.length;
      els.habitSummary.textContent = `${done}/${list.length}`;
      els.progressRing.style.setProperty("--p", percent);
      els.dailyMessage.textContent = lastMotivation || (percent === 100
        ? "Hábitos completos. Qué lujo de disciplina."
        : percent >= 50
          ? "Vas muy bien, sigue con el siguiente paso."
          : "Empieza con una acción pequeña.");
    }

    function renderStats() {
      const streak = completeStreak();
      els.weeklyHabits.textContent = `${averageHabitPercent(7)}%`;
      els.monthlyHabits.textContent = `${averageHabitPercent(30)}%`;
      els.weeklyWater.textContent = averageWaterCups(7);
      els.proteinDays.textContent = proteinDaysThisMonth();
      els.streakDays.textContent = `${streak} ${streak === 1 ? "día" : "días"}`;
      els.historyDays.textContent = `${Object.keys(data.days).length} días`;
    }

    function iconSvg(name, className = "") {
      return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${iconLibrary[name] || iconLibrary.check}</svg>`;
    }

    function iconGraphic(name, className = "") {
      if (iconAssets[name]) {
        return `<img class="${className}" src="${iconAssets[name]}" alt="" loading="lazy">`;
      }
      return iconSvg(name, className);
    }

    function renderIconPicker() {
      els.habitIconPreview.innerHTML = iconGraphic(selectedHabitIcon);
      els.habitIconGrid.innerHTML = "";
      Object.keys({ ...iconAssets, ...iconLibrary }).forEach((name) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `icon-choice ${name === selectedHabitIcon ? "active" : ""}`;
        button.innerHTML = iconGraphic(name);
        button.title = name;
        button.addEventListener("click", () => {
          selectedHabitIcon = name;
          renderIconPicker();
        });
        els.habitIconGrid.appendChild(button);
      });
    }

    function openHabitModal(id = "") {
      ensureHabitsData();
      editingHabitId = id;
      const habit = id ? habitDefs().find((item) => item.id === id) : null;
      selectedHabitIcon = habit?.icon || "sun";
      els.habitModalTitle.textContent = habit ? "Editar hábito" : "Nuevo hábito";
      els.saveHabitBtn.textContent = habit ? "Guardar cambios" : "Guardar";
      els.habitNameInput.value = habit?.name || "";
      els.habitCategoryInput.value = habit?.category || "";
      els.habitAlarmEnabled.checked = Boolean(habit?.reminder?.enabled);
      els.habitAlarmTime.value = habit?.reminder?.time || "08:00";
      renderIconPicker();
      renderHabitDays(habit?.reminder?.days || dayLabels);
      openModal("habitModal");
    }

    function renderHabitDays(selected = dayLabels) {
      els.habitDays.innerHTML = "";
      dayLabels.forEach((label) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `day-pill ${selected.includes(label) ? "active" : ""}`;
        button.textContent = label;
        button.addEventListener("click", () => button.classList.toggle("active"));
        els.habitDays.appendChild(button);
      });
    }

    function selectedHabitDays() {
      const selected = Array.from(els.habitDays.querySelectorAll(".day-pill.active")).map((button) => button.textContent);
      return selected.length ? selected : [...dayLabels];
    }

    function saveHabitFromModal() {
      ensureHabitsData();
      const name = els.habitNameInput.value.trim();
      if (!name) {
        els.habitNameInput.focus();
        return;
      }
      const existing = editingHabitId ? habitDefs().find((item) => item.id === editingHabitId) : null;
      const habit = existing || {
        id: `habit-${Date.now()}`,
        createdAt: new Date().toISOString()
      };
      habit.name = name;
      habit.category = els.habitCategoryInput.value.trim() || "Hábito diario";
      habit.icon = selectedHabitIcon;
      habit.reminder = {
        enabled: els.habitAlarmEnabled.checked,
        time: els.habitAlarmTime.value || "08:00",
        days: selectedHabitDays()
      };
      if (!existing) {
        data.habitsList.push(habit);
      }
      markPendingSync();
      saveData();
      closeModal("habitModal");
      render();
    }

    async function syncToSheets(type, payload) {
      try {
        const response = await fetch(API_URL, {
          method: "POST",
          body: JSON.stringify({ type, payload })
        });
        return response;
      } catch (error) {
        await fetch(API_URL, {
          method: "POST",
          mode: "no-cors",
          body: JSON.stringify({ type, payload })
        });
        return { ok: true, noCors: true };
      }
    }

    function currentSyncPayloads() {
      const day = getDay();
      const list = habitDefs();
      const goalMl = waterGoalMl(day);
      const takenMl = waterTakenMl(day);
      const proteinGoal = proteinGoalGrams(day);
      const completed = list.filter((habit) => day.completedHabits?.[habit.id]);
      const entriesForToday = (data.waterEntries || []).filter((entry) => entry.date === todayKey);
      const payloads = [
        {
          type: "daily_log",
          payload: {
            date: todayKey,
            user_id: USER_ID,
            total_habits: list.length,
            completed_habits: completed.length,
            completion_percentage: habitPercent(day),
            water_goal_ml: goalMl,
            water_consumed_ml: takenMl,
            water_glasses_goal: waterGoalCups(day),
            water_glasses_completed: Number(day.waterCups) || 0,
            protein_goal_g: proteinGoal,
            protein_consumed_g: day.proteinDone ? proteinGoal : 0
          }
        },
        {
          type: "settings",
          payload: {
            user_id: USER_ID,
            water_goal_ml: goalMl,
            water_glasses_goal: waterGoalCups(day),
            protein_goal_g: proteinGoal,
            weight_lbs: Number(day.proteinWeight) || "",
            updated_at: new Date().toISOString()
          }
        }
      ];

      list.forEach((habit) => {
        payloads.push({
          type: "habit",
          payload: {
            habit_id: habit.id,
            user_id: USER_ID,
            habit_name: habit.name,
            icon: habit.icon,
            active_days: habit.reminder?.days || dayLabels,
            reminder_enabled: Boolean(habit.reminder?.enabled),
            reminder_time: habit.reminder?.time || "",
            created_at: habit.createdAt
          }
        });
        payloads.push({
          type: "habit_entry",
          payload: {
            date: todayKey,
            user_id: USER_ID,
            habit_id: habit.id,
            habit_name: habit.name,
            completed: Boolean(day.completedHabits?.[habit.id]),
            completed_at: data.habitCompletionTimes?.[todayKey]?.[habit.id] || ""
          }
        });
      });

      if (entriesForToday.length) {
        entriesForToday.forEach((entry) => {
          payloads.push({ type: "water_entry", payload: { ...entry, user_id: USER_ID } });
        });
      } else {
        payloads.push({
          type: "water_entry",
          payload: {
            date: todayKey,
            user_id: USER_ID,
            amount_ml: takenMl,
            glasses_added: Number(day.waterCups) || 0,
            entry_time: new Date().toISOString()
          }
        });
      }

      return payloads;
    }

    async function syncAllToSheets(manual = false) {
      if (!navigator.onLine && !manual) return;
      updateSyncStatus("Pendiente de sincronizar");
      try {
        const payloads = currentSyncPayloads();
        for (const item of payloads) {
          await syncToSheets(item.type, item.payload);
        }
        data.pendingSync = false;
        data.lastSyncAt = new Date().toISOString();
        saveData();
        updateSyncStatus("Sincronizado con Google Sheets");
        if (manual) showSavedFeedback();
      } catch (error) {
        data.pendingSync = true;
        saveData();
        updateSyncStatus("Error al sincronizar, intenta otra vez");
      }
    }

    function launchConfetti(count = 46) {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      for (let index = 0; index < count; index += 1) {
        const piece = document.createElement("i");
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.background = index % 3 === 0 ? "#D1BFAE" : index % 3 === 1 ? "#F7AFAF" : "#F2C6C2";
        piece.style.animationDelay = `${Math.random() * 0.45}s`;
        piece.style.transform = `rotate(${Math.random() * 180}deg)`;
        confetti.appendChild(piece);
      }
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 2400);
    }

    function render() {
      renderProgress();
      renderHabits();
      renderWater();
      renderProtein();
      renderStats();
      saveData();
    }

    function openModal(id) {
      document.getElementById(id).hidden = false;
    }

    function closeModal(id) {
      document.getElementById(id).hidden = true;
    }

    function renderWaterPresets() {
      const day = getDay();
      els.waterPresets.innerHTML = "";
      [6, 7, 8, 9, 10, 11, 12].forEach((cups) => {
        const button = document.createElement("button");
        button.className = `preset ${cups === (Number(els.waterGoalCupsInput.value) || waterGoalCups(day)) ? "active" : ""}`;
        button.type = "button";
        button.textContent = `${cups} (${cups * mlPerCup} ml)`;
        button.addEventListener("click", () => {
          els.waterGoalCupsInput.value = cups;
          updateWaterGoalPreview();
          renderWaterPresets();
        });
        els.waterPresets.appendChild(button);
      });
    }

    function updateWaterGoalPreview() {
      const cups = Math.max(1, Number(els.waterGoalCupsInput.value) || 8);
      els.waterGoalPreview.textContent = `${cups} vasos de 8 oz (${cups * mlPerCup} ml)`;
    }

    function openGoalModal() {
      els.waterGoalCupsInput.value = waterGoalCups(getDay());
      updateWaterGoalPreview();
      renderWaterPresets();
      openModal("goalModal");
    }

    function openAlarmModal(habitId) {
      const habit = habitDefs().find((item) => item.id === habitId);
      const alarm = habit?.reminder || { enabled: false, time: "08:00", days: [...dayLabels] };
      activeAlarmHabit = habitId;
      els.alarmHabitName.textContent = habit?.name || "Hábito";
      els.alarmEnabled.checked = alarm.enabled;
      els.alarmTime.value = alarm.time || "08:00";
      els.alarmDays.innerHTML = "";
      dayLabels.forEach((label) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `day-pill ${(alarm.days || dayLabels).includes(label) ? "active" : ""}`;
        button.textContent = label;
        button.addEventListener("click", () => button.classList.toggle("active"));
        els.alarmDays.appendChild(button);
      });
      openModal("alarmModal");
    }

    function requestNotificationPermission() {
      if (!("Notification" in window)) {
        els.notificationNotice.textContent = "Tu alarma está guardada. Este navegador no permite notificaciones locales.";
        return;
      }
      if (Notification.permission === "default") {
        Notification.requestPermission().then(() => {
          els.notificationNotice.textContent = "Tu alarma está guardada. Las notificaciones dependen del permiso del navegador.";
        });
      }
    }

    function currentDayLabel() {
      return dayLabels[(new Date().getDay() + 6) % 7];
    }

    function playReminderTone() {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        alarmAudioContext = alarmAudioContext || new AudioContext();
        const oscillator = alarmAudioContext.createOscillator();
        const gain = alarmAudioContext.createGain();
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(720, alarmAudioContext.currentTime);
        gain.gain.setValueAtTime(0.0001, alarmAudioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.16, alarmAudioContext.currentTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, alarmAudioContext.currentTime + 0.85);
        oscillator.connect(gain);
        gain.connect(alarmAudioContext.destination);
        oscillator.start();
        oscillator.stop(alarmAudioContext.currentTime + 0.9);
      } catch (error) {
        console.warn("El audio de alarma no pudo reproducirse", error);
      }
    }

    function triggerHabitReminder(habit) {
      els.alarmBannerTitle.textContent = `Recordatorio: ${habit.name}`;
      els.alarmBannerText.textContent = "Tu hábito está esperando por ti.";
      els.alarmBanner.hidden = false;
      playReminderTone();
      if (navigator.vibrate) navigator.vibrate([90, 40, 90]);
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(`Hábito: ${habit.name}`, { body: "Es hora de tu hábito.", icon: "icon-192.png" });
      }
    }

    function checkActiveReminders() {
      // Reminder loop: works while the PWA/browser tab is open or active.
      const now = new Date();
      const hour = String(now.getHours()).padStart(2, "0");
      const minute = String(now.getMinutes()).padStart(2, "0");
      const time = `${hour}:${minute}`;
      const day = currentDayLabel();
      habitDefs().forEach((habit) => {
        const reminder = habit.reminder || {};
        if (!reminder.enabled || reminder.time !== time || !(reminder.days || dayLabels).includes(day)) return;
        const key = `${todayKey}-${habit.id}-${time}`;
        if (firedAlarmKeys.has(key)) return;
        firedAlarmKeys.add(key);
        triggerHabitReminder(habit);
      });
    }

    document.querySelectorAll(".tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
        document.querySelectorAll(".panel").forEach((panel) => panel.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById(tab.dataset.tab).classList.add("active");
      });
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".habit-shell")) {
        document.querySelectorAll(".habit-shell").forEach((item) => item.classList.remove("menu-open"));
      }
    });

    els.addWaterBtn.addEventListener("click", () => openModal("waterModal"));
    els.openWaterModal.addEventListener("click", () => openModal("waterModal"));
    els.waterGoalBtn.addEventListener("click", openGoalModal);
    els.waterGoalCupsInput.addEventListener("input", updateWaterGoalPreview);

    els.confirmAddWater.addEventListener("click", () => {
      const day = getDay();
      const added = Number(els.waterAddAmount.value);
      const previous = Number(day.waterCups) || 0;
      day.waterCups = Math.min(waterGoalCups(day), previous + added);
      const actualAdded = Math.max(0, day.waterCups - previous);
      if (actualAdded) {
        data.waterEntries = data.waterEntries || [];
        data.waterEntries.push({
          date: todayKey,
          amount_ml: actualAdded * mlPerCup,
          glasses_added: actualAdded,
          entry_time: new Date().toISOString()
        });
      }
      markPendingSync();
      saveData();
      render();
      closeModal("waterModal");
    });

    els.saveWaterGoal.addEventListener("click", () => {
      const day = getDay();
      data.waterGoalCups = Math.max(1, Number(els.waterGoalCupsInput.value) || 8);
      day.waterGoalCups = data.waterGoalCups;
      day.waterCups = Math.min(day.waterCups || 0, data.waterGoalCups);
      markPendingSync();
      saveData();
      render();
      closeModal("goalModal");
    });

    els.saveAlarm.addEventListener("click", () => {
      const selectedDays = Array.from(els.alarmDays.querySelectorAll(".day-pill.active")).map((button) => button.textContent);
      const habit = habitDefs().find((item) => item.id === activeAlarmHabit);
      if (habit) {
        habit.reminder = {
          enabled: els.alarmEnabled.checked,
          time: els.alarmTime.value || "08:00",
          days: selectedDays.length ? selectedDays : [...dayLabels]
        };
      }
      data.alarms = data.alarms || {};
      data.alarms[activeAlarmHabit] = {
        enabled: els.alarmEnabled.checked,
        time: els.alarmTime.value || "08:00",
        days: selectedDays.length ? selectedDays : [...dayLabels]
      };
      markPendingSync();
      saveData();
      requestNotificationPermission();
      render();
      closeModal("alarmModal");
      lastMotivation = "Tu alarma está guardada.";
      renderProgress();
    });

    els.newHabitBtn.addEventListener("click", () => openHabitModal());
    els.saveHabitBtn.addEventListener("click", saveHabitFromModal);
    els.syncSheetsBtn.addEventListener("click", () => syncAllToSheets(true));
    els.dismissAlarm.addEventListener("click", () => {
      els.alarmBanner.hidden = true;
    });

    window.addEventListener("online", () => {
      if (data.pendingSync) syncAllToSheets();
    });

    setInterval(() => {
      if (data.pendingSync && navigator.onLine) {
        syncAllToSheets();
      }
    }, 30000);

    setInterval(checkActiveReminders, 15000);

    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("service-worker.js").catch(() => {});
      });
    }

    document.querySelectorAll("[data-close-modal]").forEach((button) => {
      button.addEventListener("click", () => closeModal(button.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((modal) => {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) {
          modal.hidden = true;
        }
      });
    });

    els.proteinWeight.addEventListener("input", (event) => {
      getDay().proteinWeight = event.target.value;
      markPendingSync();
      saveData();
      render();
    });

    els.proteinGoal.addEventListener("change", (event) => {
      getDay().proteinGoal = event.target.value;
      markPendingSync();
      saveData();
      render();
    });

    els.proteinDone.addEventListener("click", () => {
      const day = getDay();
      day.proteinDone = !day.proteinDone;
      markPendingSync();
      saveData();
      render();
    });

    els.dateLabel.textContent = new Intl.DateTimeFormat("es", {
      weekday: "short",
      day: "numeric",
      month: "short"
    }).format(new Date());

    render();
    updateSyncStatus(data.pendingSync ? "Pendiente de sincronizar" : "Guardado en este dispositivo");
    if (data.pendingSync && navigator.onLine) {
      syncAllToSheets();
    }
