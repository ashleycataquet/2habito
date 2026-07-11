const storageKey = "parejaTiempoData";

const colorPalette = [
  "#D9506E", "#4C7EDB", "#2FA786", "#E8A33D",
  "#8B5CF6", "#EC7FB1", "#4CA8C9", "#C9A227",
  "#6B7280", "#DC6A4A"
];

const defaultCategories = [
  { id: "conmigo", name: "Conmigo", emoji: "❤️", color: "#D9506E" },
  { id: "trabajo", name: "Trabajo", emoji: "💼", color: "#4C7EDB" },
  { id: "otros", name: "Otros", emoji: "🌍", color: "#2FA786" }
];

const dayShort = ["D", "L", "M", "X", "J", "V", "S"];

let data = loadData();
let selectedTimerCategoryId = data.categories[0]?.id || "";
let editingCategoryId = "";
let editingEntryId = "";
let selectedCategoryColor = colorPalette[0];
let historyRange = "week";
let timerInterval = null;

const els = {
  dateLabel: document.getElementById("dateLabel"),
  timerDisplay: document.getElementById("timerDisplay"),
  timerLabel: document.getElementById("timerLabel"),
  timerCategoryPicker: document.getElementById("timerCategoryPicker"),
  timerToggleBtn: document.getElementById("timerToggleBtn"),
  timerCancelBtn: document.getElementById("timerCancelBtn"),
  todayTotal: document.getElementById("todayTotal"),
  todayDonut: document.getElementById("todayDonut"),
  todayDonutTotal: document.getElementById("todayDonutTotal"),
  todayLegend: document.getElementById("todayLegend"),
  manualCategory: document.getElementById("manualCategory"),
  manualDate: document.getElementById("manualDate"),
  manualHours: document.getElementById("manualHours"),
  manualMinutes: document.getElementById("manualMinutes"),
  manualNote: document.getElementById("manualNote"),
  addManualBtn: document.getElementById("addManualBtn"),
  todayEntryList: document.getElementById("todayEntryList"),
  todayEntryCount: document.getElementById("todayEntryCount"),
  todayEmpty: document.getElementById("todayEmpty"),
  historyRangeTabs: document.getElementById("historyRangeTabs"),
  historyList: document.getElementById("historyList"),
  historyEmpty: document.getElementById("historyEmpty"),
  weekBarChart: document.getElementById("weekBarChart"),
  monthTotal: document.getElementById("monthTotal"),
  monthDonut: document.getElementById("monthDonut"),
  monthDonutTotal: document.getElementById("monthDonutTotal"),
  monthLegend: document.getElementById("monthLegend"),
  categoryList: document.getElementById("categoryList"),
  categoryCount: document.getElementById("categoryCount"),
  newCategoryBtn: document.getElementById("newCategoryBtn"),
  categoryModalTitle: document.getElementById("categoryModalTitle"),
  categoryNameInput: document.getElementById("categoryNameInput"),
  categoryEmojiInput: document.getElementById("categoryEmojiInput"),
  categoryColorGrid: document.getElementById("categoryColorGrid"),
  saveCategoryBtn: document.getElementById("saveCategoryBtn"),
  deleteCategoryBtn: document.getElementById("deleteCategoryBtn"),
  entryModalTitle: document.getElementById("entryModalTitle"),
  entryEditCategory: document.getElementById("entryEditCategory"),
  entryEditDate: document.getElementById("entryEditDate"),
  entryEditHours: document.getElementById("entryEditHours"),
  entryEditMinutes: document.getElementById("entryEditMinutes"),
  entryEditNote: document.getElementById("entryEditNote"),
  saveEntryBtn: document.getElementById("saveEntryBtn"),
  deleteEntryBtn: document.getElementById("deleteEntryBtn")
};

function uid() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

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

function todayKey() {
  return toKey(new Date());
}

function loadData() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored && Array.isArray(stored.categories) && stored.categories.length) {
      stored.entries = Array.isArray(stored.entries) ? stored.entries : [];
      stored.activeTimer = stored.activeTimer || null;
      return stored;
    }
  } catch (error) {
    console.warn("No se pudo leer localStorage", error);
  }
  return {
    categories: defaultCategories.map((category) => ({ ...category })),
    entries: [],
    activeTimer: null
  };
}

function saveData() {
  localStorage.setItem(storageKey, JSON.stringify(data));
}

function getCategory(id) {
  return data.categories.find((category) => category.id === id) || {
    id: "",
    name: "Sin categoría",
    emoji: "❔",
    color: "#9AA0A6"
  };
}

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  if (hours <= 0) {
    return `${mins}m`;
  }
  return `${hours}h ${mins}m`;
}

function formatClock(totalSeconds) {
  const hh = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const mm = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const ss = String(Math.floor(totalSeconds % 60)).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

function entriesForDate(dateKey) {
  return data.entries.filter((entry) => entry.date === dateKey);
}

function entriesInRange(startKey, endKey) {
  return data.entries.filter((entry) => entry.date >= startKey && entry.date <= endKey);
}

function totalsForEntries(entries) {
  const totals = new Map();
  entries.forEach((entry) => {
    totals.set(entry.categoryId, (totals.get(entry.categoryId) || 0) + entry.minutes);
  });
  return totals;
}

function addEntry(entry) {
  data.entries.push({ id: uid(), createdAt: new Date().toISOString(), ...entry });
  saveData();
}

function openModal(id) {
  document.getElementById(id).hidden = false;
}

function closeModal(id) {
  document.getElementById(id).hidden = true;
}

// ---- Timer ----

function startTimer(categoryId) {
  if (!categoryId) return;
  data.activeTimer = { categoryId, startedAt: new Date().toISOString() };
  saveData();
  renderTimer();
}

function stopTimer(save) {
  const timer = data.activeTimer;
  if (!timer) return;
  if (save) {
    const elapsedMs = Date.now() - new Date(timer.startedAt).getTime();
    const minutes = Math.max(1, Math.round(elapsedMs / 60000));
    addEntry({
      categoryId: timer.categoryId,
      date: toKey(new Date(timer.startedAt)),
      minutes,
      note: ""
    });
  }
  data.activeTimer = null;
  saveData();
  renderTimer();
  renderToday();
  renderHistory();
  renderStats();
}

function selectTimerCategory(id) {
  if (data.activeTimer) {
    if (data.activeTimer.categoryId === id) return;
    stopTimer(true);
    startTimer(id);
  } else {
    selectedTimerCategoryId = id;
    renderTimer();
  }
}

function renderCategoryChips(container, activeId, onClick) {
  container.innerHTML = "";
  data.categories.forEach((category) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `category-chip${category.id === activeId ? " active" : ""}`;
    chip.style.setProperty("--chip-color", category.color);
    chip.textContent = `${category.emoji} ${category.name}`;
    chip.addEventListener("click", () => onClick(category.id));
    container.appendChild(chip);
  });
}

function renderTimer() {
  const timer = data.activeTimer;
  const activeId = timer ? timer.categoryId : selectedTimerCategoryId;
  renderCategoryChips(els.timerCategoryPicker, activeId, selectTimerCategory);

  if (timer) {
    const category = getCategory(timer.categoryId);
    const elapsedSeconds = Math.max(0, Math.floor((Date.now() - new Date(timer.startedAt).getTime()) / 1000));
    els.timerDisplay.textContent = formatClock(elapsedSeconds);
    els.timerLabel.textContent = `En curso: ${category.emoji} ${category.name}`;
    els.timerToggleBtn.textContent = "Detener";
    els.timerCancelBtn.hidden = false;
  } else {
    els.timerDisplay.textContent = "00:00:00";
    els.timerLabel.textContent = "Ningún cronómetro activo";
    els.timerToggleBtn.textContent = "Iniciar";
    els.timerCancelBtn.hidden = true;
  }
}

function tickTimer() {
  if (!data.activeTimer) return;
  const elapsedSeconds = Math.max(0, Math.floor((Date.now() - new Date(data.activeTimer.startedAt).getTime()) / 1000));
  els.timerDisplay.textContent = formatClock(elapsedSeconds);
}

// ---- Donut + legend ----

function renderDonut(donutEl, totalEl, legendEl, totals) {
  const totalMinutes = Array.from(totals.values()).reduce((sum, value) => sum + value, 0);
  const legend = donutEl.querySelector(".donut-center");

  if (totalMinutes <= 0) {
    donutEl.style.background = "conic-gradient(#EEE1E6 0% 100%)";
  } else {
    let cursor = 0;
    const segments = [];
    data.categories.forEach((category) => {
      const minutes = totals.get(category.id) || 0;
      if (minutes <= 0) return;
      const start = (cursor / totalMinutes) * 100;
      cursor += minutes;
      const end = (cursor / totalMinutes) * 100;
      segments.push(`${category.color} ${start}% ${end}%`);
    });
    donutEl.style.background = segments.length
      ? `conic-gradient(${segments.join(", ")})`
      : "conic-gradient(#EEE1E6 0% 100%)";
  }
  donutEl.innerHTML = "";
  donutEl.appendChild(legend);

  const hours = Math.floor(totalMinutes / 60);
  totalEl.textContent = totalMinutes > 0 ? `${hours}h` : "0h";

  legendEl.innerHTML = "";
  if (totalMinutes <= 0) {
    const row = document.createElement("div");
    row.className = "legend-row";
    row.textContent = "Sin registros todavía.";
    legendEl.appendChild(row);
    return;
  }
  data.categories.forEach((category) => {
    const minutes = totals.get(category.id) || 0;
    if (minutes <= 0) return;
    const percent = Math.round((minutes / totalMinutes) * 100);
    const row = document.createElement("div");
    row.className = "legend-row";
    row.innerHTML = `<span class="legend-dot" style="background:${category.color}"></span>${category.emoji} ${category.name} · ${percent}%<strong>${formatDuration(minutes)}</strong>`;
    legendEl.appendChild(row);
  });
}

// ---- Entry rows ----

function renderEntryRow(entry) {
  const category = getCategory(entry.categoryId);
  const row = document.createElement("div");
  row.className = "entry-row";
  row.innerHTML = `
    <div class="entry-dot" style="background:${category.color}22;color:${category.color}">${category.emoji}</div>
    <div class="entry-info">
      <strong>${category.name}</strong>
      <span>${entry.note ? entry.note : "Sin nota"}</span>
    </div>
    <div class="entry-duration">${formatDuration(entry.minutes)}</div>
  `;
  row.addEventListener("click", () => openEntryModal(entry.id));
  return row;
}

// ---- Today panel ----

function renderToday() {
  const entries = entriesForDate(todayKey()).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  const totals = totalsForEntries(entries);
  const totalMinutes = Array.from(totals.values()).reduce((sum, value) => sum + value, 0);

  els.todayTotal.textContent = formatDuration(totalMinutes);
  renderDonut(els.todayDonut, els.todayDonutTotal, els.todayLegend, totals);

  els.todayEntryList.innerHTML = "";
  entries.forEach((entry) => els.todayEntryList.appendChild(renderEntryRow(entry)));
  els.todayEntryCount.textContent = String(entries.length);
  els.todayEmpty.hidden = entries.length > 0;

  populateCategorySelect(els.manualCategory, els.manualCategory.value || data.categories[0]?.id);
}

// ---- History panel ----

function renderHistory() {
  let entries;
  if (historyRange === "all") {
    entries = data.entries.slice();
  } else {
    const days = historyRange === "week" ? 6 : 29;
    const startKey = toKey(addDays(new Date(), -days));
    entries = entriesInRange(startKey, todayKey());
  }

  entries.sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return (b.createdAt || "").localeCompare(a.createdAt || "");
  });

  els.historyList.innerHTML = "";
  els.historyEmpty.hidden = entries.length > 0;

  let lastDateKey = "";
  entries.forEach((entry) => {
    if (entry.date !== lastDateKey) {
      lastDateKey = entry.date;
      const label = document.createElement("div");
      label.className = "history-day-label";
      label.textContent = formatDateLabel(entry.date);
      els.historyList.appendChild(label);
    }
    els.historyList.appendChild(renderEntryRow(entry));
  });
}

function formatDateLabel(dateKey) {
  const date = new Date(`${dateKey}T00:00:00`);
  if (dateKey === todayKey()) return "Hoy";
  if (dateKey === toKey(addDays(new Date(), -1))) return "Ayer";
  return date.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "short" });
}

// ---- Stats panel ----

function renderStats() {
  const days = [];
  for (let index = 6; index >= 0; index -= 1) {
    days.push(addDays(new Date(), -index));
  }
  const dayTotals = days.map((date) => {
    const key = toKey(date);
    return { date, key, totals: totalsForEntries(entriesForDate(key)) };
  });
  const maxMinutes = Math.max(1, ...dayTotals.map((day) => Array.from(day.totals.values()).reduce((sum, value) => sum + value, 0)));

  els.weekBarChart.innerHTML = "";
  dayTotals.forEach((day) => {
    const col = document.createElement("div");
    col.className = "bar-col";

    const stack = document.createElement("div");
    stack.className = "bar-stack";
    const dayTotalMinutes = Array.from(day.totals.values()).reduce((sum, value) => sum + value, 0);
    const stackHeightPercent = Math.max(4, Math.round((dayTotalMinutes / maxMinutes) * 100));
    stack.style.height = `${stackHeightPercent}%`;

    data.categories.forEach((category) => {
      const minutes = day.totals.get(category.id) || 0;
      if (minutes <= 0 || dayTotalMinutes <= 0) return;
      const seg = document.createElement("div");
      seg.className = "bar-seg";
      seg.style.height = `${(minutes / dayTotalMinutes) * 100}%`;
      seg.style.background = category.color;
      stack.appendChild(seg);
    });

    const label = document.createElement("div");
    label.className = "bar-col-label";
    label.textContent = dayShort[day.date.getDay()];

    col.appendChild(stack);
    col.appendChild(label);
    els.weekBarChart.appendChild(col);
  });

  const monthStartKey = toKey(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const monthEntries = entriesInRange(monthStartKey, todayKey());
  const monthTotals = totalsForEntries(monthEntries);
  const monthMinutes = Array.from(monthTotals.values()).reduce((sum, value) => sum + value, 0);
  els.monthTotal.textContent = formatDuration(monthMinutes);
  renderDonut(els.monthDonut, els.monthDonutTotal, els.monthLegend, monthTotals);
}

// ---- Categories panel ----

function renderCategories() {
  els.categoryList.innerHTML = "";
  els.categoryCount.textContent = String(data.categories.length);
  data.categories.forEach((category) => {
    const totalMinutes = data.entries
      .filter((entry) => entry.categoryId === category.id)
      .reduce((sum, entry) => sum + entry.minutes, 0);
    const row = document.createElement("div");
    row.className = "category-row";
    row.innerHTML = `
      <div class="category-swatch" style="background:${category.color}22;color:${category.color}">${category.emoji}</div>
      <strong>${category.name}</strong>
      <span>${formatDuration(totalMinutes)} en total</span>
    `;
    row.addEventListener("click", () => openCategoryModal(category.id));
    els.categoryList.appendChild(row);
  });
}

function renderColorGrid() {
  els.categoryColorGrid.innerHTML = "";
  colorPalette.forEach((color) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `color-swatch-btn${color === selectedCategoryColor ? " active" : ""}`;
    btn.style.background = color;
    btn.addEventListener("click", () => {
      selectedCategoryColor = color;
      renderColorGrid();
    });
    els.categoryColorGrid.appendChild(btn);
  });
}

function openCategoryModal(id) {
  editingCategoryId = id;
  if (id) {
    const category = getCategory(id);
    els.categoryModalTitle.textContent = "Editar categoría";
    els.categoryNameInput.value = category.name;
    els.categoryEmojiInput.value = category.emoji;
    selectedCategoryColor = category.color;
    els.deleteCategoryBtn.hidden = data.categories.length <= 1;
  } else {
    els.categoryModalTitle.textContent = "Nueva categoría";
    els.categoryNameInput.value = "";
    els.categoryEmojiInput.value = "";
    selectedCategoryColor = colorPalette[data.categories.length % colorPalette.length];
    els.deleteCategoryBtn.hidden = true;
  }
  renderColorGrid();
  openModal("categoryModal");
}

function saveCategoryFromModal() {
  const name = els.categoryNameInput.value.trim();
  if (!name) return;
  const emoji = els.categoryEmojiInput.value.trim() || "⭐";
  if (editingCategoryId) {
    const category = getCategory(editingCategoryId);
    category.name = name;
    category.emoji = emoji;
    category.color = selectedCategoryColor;
  } else {
    data.categories.push({ id: uid(), name, emoji, color: selectedCategoryColor });
  }
  saveData();
  closeModal("categoryModal");
  renderAll();
}

function deleteCategoryFromModal() {
  if (data.categories.length <= 1 || !editingCategoryId) return;
  const removedId = editingCategoryId;
  data.categories = data.categories.filter((category) => category.id !== removedId);
  const fallbackId = data.categories.find((category) => category.id === "otros")?.id || data.categories[0].id;
  data.entries.forEach((entry) => {
    if (entry.categoryId === removedId) entry.categoryId = fallbackId;
  });
  if (data.activeTimer?.categoryId === removedId) data.activeTimer = null;
  if (selectedTimerCategoryId === removedId) selectedTimerCategoryId = fallbackId;
  saveData();
  closeModal("categoryModal");
  renderAll();
}

// ---- Entry edit modal ----

function populateCategorySelect(selectEl, selectedId) {
  selectEl.innerHTML = "";
  data.categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = `${category.emoji} ${category.name}`;
    selectEl.appendChild(option);
  });
  selectEl.value = selectedId || data.categories[0]?.id || "";
}

function openEntryModal(id) {
  editingEntryId = id;
  const entry = data.entries.find((item) => item.id === id);
  if (!entry) return;
  populateCategorySelect(els.entryEditCategory, entry.categoryId);
  els.entryEditDate.value = entry.date;
  els.entryEditHours.value = String(Math.floor(entry.minutes / 60));
  els.entryEditMinutes.value = String(entry.minutes % 60);
  els.entryEditNote.value = entry.note || "";
  openModal("entryModal");
}

function saveEntryFromModal() {
  const entry = data.entries.find((item) => item.id === editingEntryId);
  if (!entry) return;
  const hours = Math.max(0, Number(els.entryEditHours.value) || 0);
  const minutes = Math.max(0, Number(els.entryEditMinutes.value) || 0);
  const totalMinutes = Math.max(1, hours * 60 + minutes);
  entry.categoryId = els.entryEditCategory.value;
  entry.date = els.entryEditDate.value || entry.date;
  entry.minutes = totalMinutes;
  entry.note = els.entryEditNote.value.trim();
  saveData();
  closeModal("entryModal");
  renderAll();
}

function deleteEntryFromModal() {
  data.entries = data.entries.filter((item) => item.id !== editingEntryId);
  saveData();
  closeModal("entryModal");
  renderAll();
}

// ---- Manual add ----

function addManualEntry() {
  const categoryId = els.manualCategory.value;
  const date = els.manualDate.value || todayKey();
  const hours = Math.max(0, Number(els.manualHours.value) || 0);
  const minutes = Math.max(0, Number(els.manualMinutes.value) || 0);
  const totalMinutes = hours * 60 + minutes;
  if (totalMinutes <= 0) return;
  addEntry({ categoryId, date, minutes: totalMinutes, note: els.manualNote.value.trim() });
  els.manualHours.value = "0";
  els.manualMinutes.value = "0";
  els.manualNote.value = "";
  renderToday();
  renderHistory();
  renderStats();
}

// ---- Header ----

function renderHeader() {
  els.dateLabel.textContent = new Date().toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });
}

function renderAll() {
  renderHeader();
  renderTimer();
  renderToday();
  renderHistory();
  renderStats();
  renderCategories();
}

// ---- Wiring ----

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

document.querySelectorAll("#historyRangeTabs .range-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll("#historyRangeTabs .range-tab").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    historyRange = tab.dataset.range;
    renderHistory();
  });
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
});

document.querySelectorAll(".modal-backdrop").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal(modal.id);
  });
});

els.timerToggleBtn.addEventListener("click", () => {
  if (data.activeTimer) {
    stopTimer(true);
  } else {
    startTimer(selectedTimerCategoryId || data.categories[0]?.id);
  }
});

els.timerCancelBtn.addEventListener("click", () => stopTimer(false));
els.addManualBtn.addEventListener("click", addManualEntry);
els.newCategoryBtn.addEventListener("click", () => openCategoryModal(""));
els.saveCategoryBtn.addEventListener("click", saveCategoryFromModal);
els.deleteCategoryBtn.addEventListener("click", deleteCategoryFromModal);
els.saveEntryBtn.addEventListener("click", saveEntryFromModal);
els.deleteEntryBtn.addEventListener("click", deleteEntryFromModal);

els.manualDate.value = todayKey();

renderAll();
timerInterval = setInterval(tickTimer, 1000);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}
