"""
Database models for Experience Management.
"""

from typing import List, Optional

from sqlalchemy import Boolean, ForeignKey, Integer, Numeric, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base, TimestampMixin, UUIDMixin


class Category(UUIDMixin, TimestampMixin, Base):
    """Experience categories (e.g., Culture, Food, Adventure)."""
    __tablename__ = "categories"

    name: Mapped[str] = mapped_column(String(100), unique=True, index=True, nullable=False)
    slug: Mapped[str] = mapped_column(String(100), unique=True, index=True, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    icon: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    
    # Relationships
    experiences: Mapped[List["Experience"]] = relationship(back_populates="category")


class Location(UUIDMixin, TimestampMixin, Base):
    """Locations/Cities where experiences take place."""
    __tablename__ = "locations"

    name: Mapped[str] = mapped_column(String(100), nullable=False)
    slug: Mapped[str] = mapped_column(String(100), unique=True, index=True, nullable=False)
    country: Mapped[str] = mapped_column(String(100), nullable=False)
    city: Mapped[str] = mapped_column(String(100), nullable=False)
    latitude: Mapped[Optional[float]] = mapped_column(Numeric(10, 8), nullable=True)
    longitude: Mapped[Optional[float]] = mapped_column(Numeric(11, 8), nullable=True)
    
    # Relationships
    experiences: Mapped[List["Experience"]] = relationship(back_populates="location")


class Experience(UUIDMixin, TimestampMixin, Base):
    """
    Core Experience model.
    Contains price, duration, and status. Text fields are in translations.
    """
    __tablename__ = "experiences"

    slug: Mapped[str] = mapped_column(String(150), unique=True, index=True, nullable=False)
    creator_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)
    category_id: Mapped[str] = mapped_column(ForeignKey("categories.id", ondelete="RESTRICT"), index=True, nullable=False)
    location_id: Mapped[str] = mapped_column(ForeignKey("locations.id", ondelete="RESTRICT"), index=True, nullable=False)
    
    base_price: Mapped[float] = mapped_column(Numeric(10, 2), nullable=False)
    currency: Mapped[str] = mapped_column(String(10), default="USD", nullable=False)
    duration_minutes: Mapped[int] = mapped_column(Integer, nullable=False)
    
    is_active: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    is_approved: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    
    # Relationships
    creator = relationship("User") # Assuming User model is imported or string ref is enough
    category: Mapped["Category"] = relationship(back_populates="experiences")
    location: Mapped["Location"] = relationship(back_populates="experiences")
    translations: Mapped[List["ExperienceTranslation"]] = relationship(
        back_populates="experience", cascade="all, delete-orphan"
    )

    # In media module -> media = relationship(..., primaryjoin="and_(Media.entity_id==Experience.id, Media.entity_type=='experience')")


class ExperienceTranslation(UUIDMixin, TimestampMixin, Base):
    """Multi-language content for an experience."""
    __tablename__ = "experience_translations"

    experience_id: Mapped[str] = mapped_column(ForeignKey("experiences.id", ondelete="CASCADE"), index=True, nullable=False)
    language_code: Mapped[str] = mapped_column(String(10), nullable=False) # 'en', 'vi'
    
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    short_description: Mapped[str] = mapped_column(String(500), nullable=False)
    story_content: Mapped[str] = mapped_column(Text, nullable=False) # Storytelling-driven description
    included_items: Mapped[Optional[str]] = mapped_column(Text, nullable=True) # JSON array or list string
    requirements: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    
    # Relationships
    experience: Mapped["Experience"] = relationship(back_populates="translations")

    __table_args__ = (
        UniqueConstraint("experience_id", "language_code", name="uq_experience_language"),
    )
