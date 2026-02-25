from datetime import datetime
from typing import List, Optional
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class CategoryBase(BaseModel):
    name: str = Field(..., max_length=100)
    slug: str = Field(..., max_length=100)
    description: Optional[str] = None
    icon: Optional[str] = None


class CategoryCreate(CategoryBase):
    pass


class CategoryResponse(CategoryBase):
    id: UUID
    created_at: datetime
    updated_at: datetime
    
    model_config = ConfigDict(from_attributes=True)


class LocationBase(BaseModel):
    name: str = Field(..., max_length=100)
    slug: str = Field(..., max_length=100)
    country: str = Field(..., max_length=100)
    city: str = Field(..., max_length=100)
    latitude: Optional[float] = None
    longitude: Optional[float] = None


class LocationCreate(LocationBase):
    pass


class LocationResponse(LocationBase):
    id: UUID
    created_at: datetime
    updated_at: datetime
    
    model_config = ConfigDict(from_attributes=True)


class ExperienceTranslationBase(BaseModel):
    language_code: str = Field(..., max_length=10)
    title: str = Field(..., max_length=255)
    short_description: str = Field(..., max_length=500)
    story_content: str
    included_items: Optional[str] = None
    requirements: Optional[str] = None


class ExperienceTranslationCreate(ExperienceTranslationBase):
    pass


class ExperienceTranslationResponse(ExperienceTranslationBase):
    id: UUID
    
    model_config = ConfigDict(from_attributes=True)


class ExperienceBase(BaseModel):
    slug: str = Field(..., max_length=150)
    base_price: float = Field(..., ge=0)
    currency: str = Field(default="USD", max_length=10)
    duration_minutes: int = Field(..., gt=0)
    is_active: bool = False
    is_approved: bool = False


class ExperienceCreate(ExperienceBase):
    category_id: UUID
    location_id: UUID
    translations: List[ExperienceTranslationCreate]


class ExperienceUpdate(BaseModel):
    base_price: Optional[float] = Field(None, ge=0)
    currency: Optional[str] = Field(None, max_length=10)
    duration_minutes: Optional[int] = Field(None, gt=0)
    is_active: Optional[bool] = None
    # Usually, translation updates are handled separately or via complete dict replacement
    # Taking a simplified approach here where all translation updates are full replacements for simplicity


class ExperienceResponse(ExperienceBase):
    id: UUID
    creator_id: UUID
    category_id: UUID
    location_id: UUID
    created_at: datetime
    updated_at: datetime
    
    # We can embed translations or just return the primary one depending on requirements
    translations: List[ExperienceTranslationResponse] = []
    
    # Ideally, would also include category and location info
    # category: Optional[CategoryResponse] = None
    # location: Optional[LocationResponse] = None
    
    model_config = ConfigDict(from_attributes=True)
