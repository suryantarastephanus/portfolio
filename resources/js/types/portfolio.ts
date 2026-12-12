export interface ProjectScreenshot {
    src: string;
    label: string;
    role: string;
}

export interface Project {
    id: number;
    slug: string;
    title: string;
    subtitle: string | null;
    category: string;
    pillars: string[] | null;
    description: string;
    features: string[] | null;
    tech_stack: string[] | null;
    live_url: string | null;
    repo_url: string | null;
    thumbnail_path: string | null;
    video_path: string | null;
    screenshots: ProjectScreenshot[] | null;
    status: string;
    sort_order: number;
    is_featured: boolean;
}

export interface Certificate {
    id: number;
    title: string;
    issuer: string;
    issued_at: string | null;
    credential_url: string | null;
    image_path: string | null;
    sort_order: number;
}

export interface PortfolioComment {
    id: number;
    author_name: string;
    message: string;
    is_pinned: boolean;
    created_at: string;
}

export interface ContactMessage {
    id: number;
    name: string;
    email: string;
    subject: string | null;
    message: string;
    is_read: boolean;
    created_at: string;
}

export interface PortfolioStats {
    projectsCount: number;
    certificatesCount: number;
    yearsExperience: number;
}

export interface ChangelogEntry {
    version: string;
    date: string;
    title: string;
    changes: string[];
}

export interface AppVersion {
    current: string;
    released_at: string;
    changelog: ChangelogEntry[];
}
