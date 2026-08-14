const KEY = "second-year-progress-v1";

export type ProgressState = {
  done: string[];
  drills: Record<string, { attempts: number; correct: number; streak: number }>;
};

export function emptyProgress(): ProgressState {
  return { done: [], drills: {} };
}

export function loadProgress(): ProgressState {
  if (typeof localStorage === "undefined") return emptyProgress();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as ProgressState;
    return {
      done: Array.isArray(parsed.done) ? parsed.done : [],
      drills: parsed.drills && typeof parsed.drills === "object" ? parsed.drills : {},
    };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function markSection(id: string, done = true): ProgressState {
  const state = loadProgress();
  const set = new Set(state.done);
  if (done) set.add(id);
  else set.delete(id);
  state.done = [...set].sort();
  saveProgress(state);
  return state;
}

export function recordDrill(packId: string, correct: boolean): ProgressState {
  const state = loadProgress();
  const cur = state.drills[packId] ?? { attempts: 0, correct: 0, streak: 0 };
  cur.attempts += 1;
  if (correct) {
    cur.correct += 1;
    cur.streak += 1;
  } else {
    cur.streak = 0;
  }
  state.drills[packId] = cur;
  saveProgress(state);
  return state;
}

export function clearProgress(): ProgressState {
  const state = emptyProgress();
  saveProgress(state);
  return state;
}
