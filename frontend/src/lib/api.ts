const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

class ApiClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
  }

  private async request(path: string, options: RequestInit = {}) {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> || {}),
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: '请求失败' }));
      throw new Error(error.detail || '请求失败');
    }

    return response.json();
  }

  // Auth
  async register(phone: string, password: string, name?: string) {
    return this.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ phone, password, name }),
    });
  }

  async login(phone: string, password: string) {
    return this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ phone, password }),
    });
  }

  async sendSmsCode(phone: string) {
    return this.request(`/api/auth/sms-code?phone=${phone}`, { method: 'POST' });
  }

  // Chat
  async sendMessage(message: string, userId: string, conversationId?: string) {
    return this.request('/api/chat/send', {
      method: 'POST',
      body: JSON.stringify({ message, user_id: userId, conversation_id: conversationId }),
    });
  }

  async getConversations(userId: string) {
    return this.request(`/api/chat/conversations?user_id=${userId}`);
  }

  async getMessages(conversationId: string) {
    return this.request(`/api/chat/messages/${conversationId}`);
  }

  // Health
  async getHealthProfile(userId: string) {
    return this.request(`/api/health/profile?user_id=${userId}`);
  }

  async updateHealthProfile(userId: string, profile: any) {
    return this.request(`/api/health/profile?user_id=${userId}`, {
      method: 'PUT',
      body: JSON.stringify(profile),
    });
  }

  async getFamilyMembers(userId: string) {
    return this.request(`/api/health/family?user_id=${userId}`);
  }

  async addFamilyMember(userId: string, member: any) {
    return this.request(`/api/health/family?user_id=${userId}`, {
      method: 'POST',
      body: JSON.stringify(member),
    });
  }

  // Care messages
  async getCareMessages(userId: string) {
    return this.request(`/api/care/messages?user_id=${userId}`);
  }

  async markCareMessageRead(userId: string, messageId: string) {
    return this.request(`/api/care/messages/${messageId}/read?user_id=${userId}`, {
      method: 'PUT',
    });
  }

  async getUnreadCount(userId: string) {
    return this.request(`/api/care/unread-count?user_id=${userId}`);
  }

  // Appointments
  async getAppointments(userId: string) {
    return this.request(`/api/appointments?user_id=${userId}`);
  }

  async createAppointment(userId: string, appointment: any) {
    return this.request(`/api/appointments?user_id=${userId}`, {
      method: 'POST',
      body: JSON.stringify(appointment),
    });
  }

  // Admin
  async adminLogin(username: string, password: string) {
    return this.request('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
  }

  async getAIConfigs() {
    return this.request('/api/admin/ai-config');
  }

  async createAIConfig(config: any) {
    return this.request('/api/admin/ai-config', {
      method: 'POST',
      body: JSON.stringify(config),
    });
  }

  async updateAIConfig(configId: string, config: any) {
    return this.request(`/api/admin/ai-config/${configId}`, {
      method: 'PUT',
      body: JSON.stringify(config),
    });
  }

  async deleteAIConfig(configId: string) {
    return this.request(`/api/admin/ai-config/${configId}`, { method: 'DELETE' });
  }

  async testAIConfig(configId: string) {
    return this.request(`/api/admin/ai-config/${configId}/test`, { method: 'POST' });
  }

  async getDashboard() {
    return this.request('/api/admin/dashboard');
  }

  async getUsers(page: number = 1) {
    return this.request(`/api/admin/users?page=${page}`);
  }

  async getCronJobs() {
    return this.request('/api/admin/cron-jobs');
  }

  async createCronJob(job: any) {
    return this.request('/api/admin/cron-jobs', {
      method: 'POST',
      body: JSON.stringify(job),
    });
  }

  async triggerCronJob(jobId: string) {
    return this.request(`/api/admin/cron-jobs/${jobId}/trigger`, { method: 'POST' });
  }

  async getSystemConfigs() {
    return this.request('/api/admin/system-config');
  }

  async updateSystemConfig(config: any) {
    return this.request('/api/admin/system-config', {
      method: 'PUT',
      body: JSON.stringify(config),
    });
  }
}

export const api = new ApiClient();
