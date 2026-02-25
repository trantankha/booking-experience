export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    icon: string | null;
    created_at: string;
    updated_at: string;
}

export interface Location {
    id: string;
    name: string;
    slug: string;
    country: string;
    city: string;
    latitude: number | null;
    longitude: number | null;
    created_at: string;
    updated_at: string;
}

export interface ExperienceTranslation {
    id: string;
    language_code: string;
    title: string;
    short_description: string;
    story_content: string;
    included_items: string | null;
    requirements: string | null;
}

export interface Experience {
    id: string;
    slug: string;
    creator_id: string;
    category_id: string;
    location_id: string;
    base_price: number;
    currency: string;
    duration_minutes: number;
    is_active: boolean;
    is_approved: boolean;
    created_at: string;
    updated_at: string;
    translations: ExperienceTranslation[];
    // Included when populated
    category?: Category;
    location?: Location;
    rating?: number | string;
    images?: Array<{ url: string; id?: string }>;
}

export interface ApiResponse<T> {
    status: string;
    message: string;
    data: T;
    meta?: any;
}
