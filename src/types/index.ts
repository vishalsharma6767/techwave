export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  image_url?: string;
  bio?: string;
  linkedin_url?: string;
  github_url?: string;
  twitter_url?: string;
  display_order: number;
  created_at: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  event_type: string;
  event_date: string;
  location?: string;
  registration_link?: string;
  image_url?: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  created_at: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  team_members: string[];
  github_url?: string;
  demo_url?: string;
  image_url?: string;
  status: 'ongoing' | 'completed' | 'planned';
  created_at: string;
}

export interface Blog {
  id: string;
  title: string;
  content: string;
  excerpt?: string;
  author: string;
  category: string;
  tags: string[];
  image_url?: string;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'archived';
  created_at: string;
}

export interface HomepageSettings {
  id: string;
  hero_title: string;
  hero_subtitle: string;
  hero_description?: string;
  hero_image_url?: string;
  logo_url?: string;
  stat_members: number;
  stat_events: number;
  stat_projects: number;
  about_text?: string;
  mission_text?: string;
  updated_at: string;
}

export interface AuthUser {
  id: string;
  email: string;
  full_name?: string;
  role: string;
}
