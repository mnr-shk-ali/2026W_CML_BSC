// storage.js — data layer: load/save exams from localStorage, ID generation

const STORAGE_KEY = "studyhub_exams";

function loadExams() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
}

function saveExams(exams) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(exams));
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
