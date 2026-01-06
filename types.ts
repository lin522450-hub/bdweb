
export enum DevelopmentStatus {
  LEAD = '名單',
  CONTACTED = '已聯繫',
  NEGOTIATING = '洽談中',
  CONTRACTED = '已簽約',
  ON_HOLD = '暫緩'
}

export interface ActivityLog {
  id: string;
  date: string;
  note: string;
  type: 'call' | 'visit' | 'email' | 'meeting';
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  phone: string;
  hrContact: string;
  status: DevelopmentStatus;
  logs: ActivityLog[];
  address?: string;
  createdAt: string;
  updatedAt: string;
}

export interface JobVacancy {
  title: string;
  salary: string;
  link: string;
  location: string;
}

export interface InsightsData {
  summary: string;
  vacancies: JobVacancy[];
  sources: { title: string; web: { uri: string } }[];
}
