from typing import List, Optional
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.modules.experiences.models import Category, Experience, ExperienceTranslation, Location
from app.modules.experiences.schemas import ExperienceCreate, ExperienceUpdate


class ExperienceService:
    @staticmethod
    async def get_experiences(
        session: AsyncSession,
        skip: int = 0,
        limit: int = 100,
        category_id: Optional[UUID] = None,
        location_id: Optional[UUID] = None,
        is_active: Optional[bool] = None,
    ) -> List[Experience]:
        query = select(Experience).options(
            selectinload(Experience.translations)
        )
        
        if category_id:
            query = query.where(Experience.category_id == str(category_id))
        if location_id:
            query = query.where(Experience.location_id == str(location_id))
        if is_active is not None:
            query = query.where(Experience.is_active == is_active)
            
        query = query.offset(skip).limit(limit)
        result = await session.execute(query)
        return list(result.scalars().all())

    @staticmethod
    async def get_experience_by_id(session: AsyncSession, experience_id: UUID) -> Optional[Experience]:
        query = select(Experience).options(
            selectinload(Experience.translations)
        ).where(Experience.id == str(experience_id))
        
        result = await session.execute(query)
        return result.scalar_one_or_none()

    @staticmethod
    async def create_experience(session: AsyncSession, experience_data: ExperienceCreate, creator_id: UUID) -> Experience:
        # Create translations securely
        translations_data = experience_data.translations
        
        new_experience = Experience(
            slug=experience_data.slug,
            creator_id=str(creator_id),
            category_id=str(experience_data.category_id),
            location_id=str(experience_data.location_id),
            base_price=experience_data.base_price,
            currency=experience_data.currency,
            duration_minutes=experience_data.duration_minutes,
            is_active=experience_data.is_active,
            is_approved=experience_data.is_approved
        )
        
        session.add(new_experience)
        await session.flush()
        
        for trans_data in translations_data:
            translation = ExperienceTranslation(
                experience_id=new_experience.id,
                language_code=trans_data.language_code,
                title=trans_data.title,
                short_description=trans_data.short_description,
                story_content=trans_data.story_content,
                included_items=trans_data.included_items,
                requirements=trans_data.requirements
            )
            session.add(translation)
            
        await session.commit()
        await session.refresh(new_experience, ["translations"])
        return new_experience

    @staticmethod
    async def update_experience(session: AsyncSession, experience_id: UUID, experience_data: ExperienceUpdate) -> Optional[Experience]:
        experience = await ExperienceService.get_experience_by_id(session, experience_id)
        if not experience:
            return None
            
        update_data = experience_data.model_dump(exclude_unset=True)
        for key, value in update_data.items():
            setattr(experience, key, value)
            
        await session.commit()
        await session.refresh(experience, ["translations"])
        return experience
