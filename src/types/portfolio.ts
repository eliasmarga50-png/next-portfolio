export type ProjectStatus = 'completed' | 'building' | 'planned'

export interface Project {
  name: string
  description: string
  technologies: string[]
  repository?: string
  status: ProjectStatus
  statusLabel: string
}

export interface SkillGroup {
  category: string
  skills: string[]
}

export interface SocialLink {
  label: string
  href: string
  external?: boolean
}

export interface PersonalInfo {
  name: string
  role: string
  introduction: string
  about: string[]
  email: string
  socialLinks: SocialLink[]
  profileImage: string
  cvDocument: string
}
