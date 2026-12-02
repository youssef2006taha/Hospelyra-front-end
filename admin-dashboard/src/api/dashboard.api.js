import api from './axios.js';

// TODO: لحد ما الباك إند يشتغل، خليها true. أول ما يبقى جاهز حولها false.
const USE_MOCK = true;

// داتا تجريبية بنفس شكل رد الـ API بالظبط (شوف TEAM_GUIDE_AR.md)
const mockDashboard = {
  hospitals: {
    total: 184,
    byStatus: { pending: 21, approved: 150, rejected: 13 },
    pendingApplications: { total: 21, items: [] },
  },
  subscriptions: {
    byStatus: { pending: 5, active: 96, expired: 13, cancelled: 2 },
  },
  plans: { active: 3 },
  patients: { total: 1240 },
  employees: { total: 320 },
  sessions: {
    byStatus: { requested: 8, approved: 15, rejected: 1, completed: 40, cancelled: 3 },
  },
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchPlatformDashboard() {
  if (USE_MOCK) {
    await delay(800);
    return mockDashboard;
  }

  const res = await api.get('/dashboard/platform');
  return res.data;
}
