const API_BASE = '/api';

function getAuthHeader(): HeadersInit {
  const token = localStorage.getItem('exambridge_token');
  return token ? { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
}

export const api = {
  async register(data: { email: string; password: string; full_name: string; current_exam_id?: string }) {
    const res = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Registration failed');
    return res.json();
  },

  async login(data: { email: string; password: string }) {
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Login failed');
    return res.json();
  },

  async getMe() {
    const res = await fetch(`${API_BASE}/me`, { headers: getAuthHeader() });
    if (!res.ok) throw new Error('Failed to fetch user');
    return res.json();
  },

  async getProfile() {
    const res = await fetch(`${API_BASE}/profile`, { headers: getAuthHeader() });
    if (!res.ok) throw new Error('Failed to load profile');
    return res.json();
  },

  async saveProfile(profileData: any) {
    const res = await fetch(`${API_BASE}/profile`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify(profileData)
    });
    if (!res.ok) throw new Error('Failed to save profile');
    return res.json();
  },

  async getExams(category?: string, education_level?: string, search?: string) {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.append('category', category);
    if (education_level && education_level !== 'All') params.append('education_level', education_level);
    if (search) params.append('search', search);
    
    const res = await fetch(`${API_BASE}/exams?${params.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch exams');
    return res.json();
  },

  async getCategories() {
    const res = await fetch(`${API_BASE}/exams/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  },

  async getExamDetail(id: string) {
    const res = await fetch(`${API_BASE}/exams/${id}`);
    if (!res.ok) throw new Error('Failed to fetch exam details');
    return res.json();
  },

  async getExamSyllabus(id: string) {
    const res = await fetch(`${API_BASE}/exams/${id}/syllabus`);
    if (!res.ok) throw new Error('Failed to fetch exam syllabus');
    return res.json();
  },

  async getPreparation(examId?: string) {
    const url = examId ? `${API_BASE}/preparation?exam_id=${examId}` : `${API_BASE}/preparation`;
    const res = await fetch(url, { headers: getAuthHeader() });
    if (!res.ok) throw new Error('Failed to load preparation tracker');
    return res.json();
  },

  async updateTopicsProgress(examId: string, topics: { topic_id: string; status: string }[]) {
    const res = await fetch(`${API_BASE}/preparation/topics`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ exam_id: examId, topics })
    });
    if (!res.ok) throw new Error('Failed to update topic status');
    return res.json();
  },

  async getRecommendations(category?: string) {
    const url = category && category !== 'All' 
      ? `${API_BASE}/recommendations?category=${encodeURIComponent(category)}`
      : `${API_BASE}/recommendations`;
    const res = await fetch(url, { headers: getAuthHeader() });
    if (!res.ok) throw new Error('Failed to fetch recommendations');
    return res.json();
  },

  async getComparison(targetExamId: string, currentExamId?: string) {
    const url = currentExamId 
      ? `${API_BASE}/exams/${targetExamId}/comparison?current_exam_id=${currentExamId}`
      : `${API_BASE}/exams/${targetExamId}/comparison`;
    const res = await fetch(url, { headers: getAuthHeader() });
    if (!res.ok) throw new Error('Failed to fetch comparison');
    return res.json();
  },

  async checkEligibility(examId: string, details?: any) {
    const res = await fetch(`${API_BASE}/eligibility`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ exam_id: examId, ...details })
    });
    if (!res.ok) throw new Error('Failed to verify eligibility');
    return res.json();
  },

  async getDeadlines() {
    const res = await fetch(`${API_BASE}/deadlines`);
    if (!res.ok) throw new Error('Failed to fetch deadlines');
    return res.json();
  },

  async getHighLeverageTopics() {
    const res = await fetch(`${API_BASE}/roi/high-leverage`);
    if (!res.ok) throw new Error('Failed to fetch high-leverage topics');
    return res.json();
  },

  async simulateWhatIf(targetTopicIds: string[], additionalHours: number = 20) {
    const res = await fetch(`${API_BASE}/what-if`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ target_topic_ids: targetTopicIds, additional_study_hours: additionalHours })
    });
    if (!res.ok) throw new Error('Failed to run what-if simulation');
    return res.json();
  },

  async explainRecommendation(targetExamId: string) {
    const res = await fetch(`${API_BASE}/ai/explain`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ target_exam_id: targetExamId })
    });
    if (!res.ok) throw new Error('Failed to get AI explanation');
    return res.json();
  },

  async compareExamsAI(examId1: string, examId2: string) {
    const res = await fetch(`${API_BASE}/ai/compare`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ exam_id_1: examId1, exam_id_2: examId2 })
    });
    if (!res.ok) throw new Error('Failed to compare exams');
    return res.json();
  }
};
