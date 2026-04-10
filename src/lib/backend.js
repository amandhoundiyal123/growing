const APP_KEY = 'growthquest_backend_v1';

const defaultStore = {
  users: [],
  sessionUserId: null,
};

const defaultProfile = {
  name: 'Aman',
  avatarId: 'baki',
  goals: ['Muscle', 'Discipline'],
  theme: 'dark',
  onboardingCompleted: false,
  createdAt: new Date().toISOString(),
  stats: {
    xp: 0,
    totalDays: 0,
    currentStreak: 0,
    bestStreak: 0,
    weeklyData: [0, 0, 0, 0, 0, 0, 0],
    monthlyData: [0, 0, 0, 0],
    categoryCounts: { training: 0, recovery: 0, nutrition: 0, discipline: 0 },
    completionsByDate: {},
    lastActiveDate: null,
  },
};

function safeDateKey(input = new Date()) {
  const date = new Date(input);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getWeekdayIndex(dateKey) {
  const date = new Date(`${dateKey}T00:00:00`);
  const day = date.getDay();
  return day === 0 ? 6 : day - 1;
}

function getWeekOfMonth(dateKey) {
  const date = new Date(`${dateKey}T00:00:00`);
  return Math.min(3, Math.floor((date.getDate() - 1) / 7));
}

function loadStore() {
  try {
    const raw = localStorage.getItem(APP_KEY);
    if (!raw) return structuredClone(defaultStore);
    return { ...structuredClone(defaultStore), ...JSON.parse(raw) };
  } catch {
    return structuredClone(defaultStore);
  }
}

function saveStore(store) {
  localStorage.setItem(APP_KEY, JSON.stringify(store));
}

function sanitizeUser(user) {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
}

function recalculateDerivedStats(stats) {
  const entries = Object.entries(stats.completionsByDate || {})
    .filter(([, value]) => Array.isArray(value.completedHabits) && value.completedHabits.length > 0)
    .sort(([a], [b]) => a.localeCompare(b));

  const totalDays = entries.length;
  let currentStreak = 0;
  let bestStreak = 0;
  let run = 0;
  let previousDate = null;
  const todayKey = safeDateKey();

  entries.forEach(([dateKey], index) => {
    if (index === 0) {
      run = 1;
    } else {
      const prev = new Date(`${previousDate}T00:00:00`);
      const current = new Date(`${dateKey}T00:00:00`);
      const diffDays = Math.round((current - prev) / 86400000);
      run = diffDays === 1 ? run + 1 : 1;
    }
    bestStreak = Math.max(bestStreak, run);
    previousDate = dateKey;
  });

  if (entries.length) {
    const latestDate = entries[entries.length - 1][0];
    const latest = new Date(`${latestDate}T00:00:00`);
    const today = new Date(`${todayKey}T00:00:00`);
    const diffDays = Math.round((today - latest) / 86400000);
    if (diffDays <= 1) {
      currentStreak = run;
    }
  }

  const weeklyData = [0, 0, 0, 0, 0, 0, 0];
  const monthlyData = [0, 0, 0, 0];
  for (const [dateKey, value] of entries) {
    weeklyData[getWeekdayIndex(dateKey)] += value.completedHabits.length;
    monthlyData[getWeekOfMonth(dateKey)] += value.completedHabits.length;
  }

  return {
    ...stats,
    totalDays,
    currentStreak,
    bestStreak,
    weeklyData,
    monthlyData,
    lastActiveDate: entries.length ? entries[entries.length - 1][0] : null,
  };
}

function buildUserProgress(user) {
  return {
    ...user.profile,
    stats: recalculateDerivedStats(user.profile.stats),
  };
}

export function registerUser({ name, email, password }) {
  const store = loadStore();
  const normalizedEmail = email.trim().toLowerCase();
  if (store.users.some((user) => user.email === normalizedEmail)) {
    throw new Error('An account with this email already exists.');
  }

  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    password,
    profile: {
      ...structuredClone(defaultProfile),
      name: name.trim(),
      createdAt: new Date().toISOString(),
    },
  };

  store.users.push(user);
  store.sessionUserId = user.id;
  saveStore(store);
  return sanitizeUser(user);
}

export function loginUser({ email, password }) {
  const store = loadStore();
  const normalizedEmail = email.trim().toLowerCase();
  const user = store.users.find((entry) => entry.email === normalizedEmail);
  if (!user || user.password !== password) {
    throw new Error('Invalid email or password.');
  }
  store.sessionUserId = user.id;
  saveStore(store);
  return sanitizeUser(user);
}

export function logoutUser() {
  const store = loadStore();
  store.sessionUserId = null;
  saveStore(store);
}

export function getCurrentUser() {
  const store = loadStore();
  if (!store.sessionUserId) return null;
  const user = store.users.find((entry) => entry.id === store.sessionUserId);
  return sanitizeUser(user);
}

export function getUserProgress(userId) {
  const store = loadStore();
  const user = store.users.find((entry) => entry.id === userId);
  if (!user) return null;
  return buildUserProgress(user);
}

export function updateUserProfile(userId, updates) {
  const store = loadStore();
  const user = store.users.find((entry) => entry.id === userId);
  if (!user) throw new Error('User not found.');

  user.name = updates.name ?? user.name;
  user.profile = {
    ...user.profile,
    ...updates,
    name: updates.name ?? user.profile.name,
    stats: {
      ...user.profile.stats,
      ...(updates.stats ?? {}),
    },
  };

  user.profile.stats = recalculateDerivedStats(user.profile.stats);
  saveStore(store);
  return {
    user: sanitizeUser(user),
    progress: buildUserProgress(user),
  };
}

export function toggleHabitCompletion(userId, habit) {
  const store = loadStore();
  const user = store.users.find((entry) => entry.id === userId);
  if (!user) throw new Error('User not found.');

  const dateKey = safeDateKey();
  const profile = user.profile;
  const stats = profile.stats;
  const record = stats.completionsByDate[dateKey] || { completedHabits: [], xp: 0 };
  const alreadyDone = record.completedHabits.includes(habit.id);

  if (alreadyDone) {
    record.completedHabits = record.completedHabits.filter((id) => id !== habit.id);
    record.xp = Math.max(0, record.xp - habit.xp);
    stats.xp = Math.max(0, stats.xp - habit.xp);
    stats.categoryCounts[habit.category] = Math.max(0, (stats.categoryCounts[habit.category] || 0) - 1);
  } else {
    record.completedHabits = [...record.completedHabits, habit.id];
    record.xp += habit.xp;
    stats.xp += habit.xp;
    stats.categoryCounts[habit.category] = (stats.categoryCounts[habit.category] || 0) + 1;
  }

  if (record.completedHabits.length === 0) {
    delete stats.completionsByDate[dateKey];
  } else {
    stats.completionsByDate[dateKey] = record;
  }

  profile.stats = recalculateDerivedStats(stats);
  saveStore(store);
  return buildUserProgress(user);
}

export function exportUserData(userId) {
  const store = loadStore();
  const user = store.users.find((entry) => entry.id === userId);
  if (!user) throw new Error('User not found.');
  return JSON.stringify({
    user: sanitizeUser(user),
    progress: buildUserProgress(user),
  }, null, 2);
}

export function clearBackend() {
  localStorage.removeItem(APP_KEY);
}
