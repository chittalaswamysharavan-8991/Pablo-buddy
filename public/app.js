(() => {
  "use strict";
  const STORAGE_KEY = "pablo-pulse-captures-v1";
  const $ = (id) => document.getElementById(id);
  const els = {
    stateDot: $("state-dot"), stateTitle: $("state-title"), stateCopy: $("state-copy"),
    voice: $("voice-button"), voiceLabel: $("voice-label"), type: $("type-button"),
    workspaceTitle: $("workspace-title"), historyToggle: $("history-toggle"), historyCount: $("history-count"),
    draftView: $("draft-view"), category: $("draft-category"), label: $("draft-label"), value: $("draft-value"),
    edit: $("edit-button"), confirm: $("confirm-button"), editor: $("editor"), input: $("capture-text"), cancel: $("cancel-button"),
    confirmedView: $("confirmed-view"), confirmedTitle: $("confirmed-title"), confirmedCopy: $("confirmed-copy"), newCapture: $("new-capture"),
    historyView: $("history-view"), historyList: $("history-list"), emptyHistory: $("empty-history"), exportButton: $("export-button"),
    trustNote: $("trust-note"), toast: $("toast")
  };
  let draft = { category: "Health", label: "Water", value: "500 ml" };
  let captures = load();
  let recognition = null;
  let listening = false;
  let toastTimer = 0;

  function load() {
    try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); return Array.isArray(value) ? value.slice(0, 50) : []; }
    catch { return []; }
  }
  function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(captures.slice(0, 50))); }
  function id() { return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`; }
  function showToast(message) {
    els.toast.textContent = message; els.toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2600);
  }
  function interpret(text) {
    const clean = text.trim(); const normalized = clean.toLowerCase();
    if (/task|finish|remind/.test(normalized)) return { category: "Task", label: "Next action", value: clean || "Untitled task" };
    if (/project|build|deploy/.test(normalized)) return { category: "Project", label: "Update", value: clean || "Project update" };
    if (/status|today|mood/.test(normalized)) return { category: "Status", label: "Daily note", value: clean || "Daily update" };
    return { category: "Health", label: normalized.includes("water") ? "Water" : "Health note", value: normalized.includes("500") ? "500 ml" : clean || "500 ml" };
  }
  function applyDraft(next) {
    draft = next; els.category.textContent = draft.category; els.label.textContent = draft.label; els.value.textContent = draft.value;
  }
  function setMode(mode) {
    els.draftView.hidden = mode !== "draft"; els.editor.hidden = mode !== "edit"; els.confirmedView.hidden = mode !== "confirmed"; els.historyView.hidden = mode !== "history";
    els.trustNote.hidden = mode === "edit" || mode === "history";
    els.workspaceTitle.textContent = mode === "history" ? "LOCAL CAPTURE HISTORY" : mode === "confirmed" ? "CONFIRMED CAPTURE" : "PABLO’S INTERPRETED DRAFT";
    els.historyToggle.setAttribute("aria-expanded", String(mode === "history"));
    if (mode === "history") renderHistory();
  }
  function updateCount() { els.historyCount.textContent = `${captures.length} local ${captures.length === 1 ? "capture" : "captures"}`; }
  function updateState(title, copy, live = false) { els.stateTitle.textContent = title; els.stateCopy.textContent = copy; els.stateDot.classList.toggle("live", live); }
  function renderHistory() {
    els.historyList.replaceChildren(); els.emptyHistory.hidden = captures.length > 0; els.exportButton.disabled = captures.length === 0;
    captures.slice(0, 10).forEach((capture) => {
      const li = document.createElement("li"); const box = document.createElement("div"); const strong = document.createElement("strong"); const span = document.createElement("span"); const time = document.createElement("time");
      strong.textContent = `${capture.category} · ${capture.label}`; span.textContent = capture.value; time.dateTime = capture.savedAt;
      time.textContent = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(new Date(capture.savedAt));
      box.append(strong, span); li.append(box, time); els.historyList.append(li);
    });
  }
  function beginVoice(event) {
    event.preventDefault(); if (listening) return; listening = true; els.voice.classList.add("listening"); els.voice.setAttribute("aria-pressed", "true"); els.voiceLabel.textContent = "Release to interpret"; updateState("Pablo is listening", "Speak naturally. Release when you’re done.", true);
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    try {
      recognition = new SpeechRecognition(); recognition.lang = "en-IN"; recognition.interimResults = false; recognition.continuous = false;
      recognition.onresult = (e) => { const text = e.results?.[0]?.[0]?.transcript || ""; if (text) { els.input.value = text; applyDraft(interpret(text)); setMode("draft"); showToast(`Heard: ${text}`); } };
      recognition.onerror = () => showToast("Voice transcription was unavailable. Type instead."); recognition.start();
    } catch { recognition = null; }
  }
  function endVoice(event) {
    event.preventDefault(); if (!listening) return; listening = false; els.voice.classList.remove("listening"); els.voice.setAttribute("aria-pressed", "false"); els.voiceLabel.textContent = "Hold to speak"; updateState("Pablo is ready", "I’ll interpret. You confirm.");
    try { recognition?.stop(); } catch { /* no-op */ }
    if (!recognition) { setMode("edit"); els.input.focus(); showToast("Voice transcription is not available here. Type your capture."); }
  }
  els.voice.addEventListener("pointerdown", beginVoice); els.voice.addEventListener("pointerup", endVoice); els.voice.addEventListener("pointercancel", endVoice); els.voice.addEventListener("contextmenu", (e) => e.preventDefault());
  els.type.addEventListener("click", () => { setMode("edit"); els.input.focus(); });
  els.edit.addEventListener("click", () => { setMode("edit"); els.input.focus(); });
  els.cancel.addEventListener("click", () => setMode("draft"));
  els.editor.addEventListener("submit", (e) => { e.preventDefault(); applyDraft(interpret(els.input.value)); setMode("draft"); updateState("Pablo interpreted it", "Review the draft, then confirm."); });
  els.confirm.addEventListener("click", () => {
    const record = { ...draft, id: id(), savedAt: new Date().toISOString() }; captures = [record, ...captures].slice(0, 50); save(); updateCount();
    els.confirmedTitle.textContent = `${draft.category} entry saved`; els.confirmedCopy.textContent = `${draft.label} · ${draft.value}`; setMode("confirmed"); updateState("Saved on this device", "Ready for your next capture.");
  });
  els.newCapture.addEventListener("click", () => { els.input.value = "Drank 500 ml water"; applyDraft({ category: "Health", label: "Water", value: "500 ml" }); setMode("draft"); updateState("Pablo is ready", "I’ll interpret. You confirm."); });
  els.historyToggle.addEventListener("click", () => setMode(els.historyView.hidden ? "history" : "draft"));
  els.exportButton.addEventListener("click", () => {
    if (!captures.length) return; const payload = { app: "Pablo Pulse", exportedAt: new Date().toISOString(), storage: "local-device-only", captures };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" })); const a = document.createElement("a"); a.href = url; a.download = `pablo-pulse-${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(url);
  });
  updateCount(); applyDraft(draft); setMode("draft");
  if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => undefined));
})();
