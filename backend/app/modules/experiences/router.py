from typing import Any
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import DatabaseSession
from app.modules.auth.dependencies import get_current_user
from app.modules.auth.models import User
from app.modules.experiences.schemas import ExperienceCreate, ExperienceResponse, ExperienceUpdate
from app.modules.experiences.services import ExperienceService
from app.shared.utils import APIResponse, create_response

router = APIRouter(tags=["experiences"])


@router.get("/", response_model=APIResponse)
async def list_experiences(
    skip: int = 0,
    limit: int = 100,
    session: AsyncSession = Depends(DatabaseSession.get_session),
) -> Any:
    experiences = await ExperienceService.get_experiences(session, skip=skip, limit=limit)
    return create_response(
        data=[ExperienceResponse.model_validate(exp).model_dump() for exp in experiences],
        message="Experiences retrieved successfully"
    )


@router.get("/{experience_id}", response_model=APIResponse)
async def get_experience(
    experience_id: UUID,
    session: AsyncSession = Depends(DatabaseSession.get_session),
) -> Any:
    experience = await ExperienceService.get_experience_by_id(session, experience_id)
    if not experience:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Experience with ID {experience_id} not found"
        )
    return create_response(
        data=ExperienceResponse.model_validate(experience).model_dump(),
        message="Experience retrieved successfully"
    )


@router.post("/", response_model=APIResponse, status_code=status.HTTP_201_CREATED)
async def create_experience(
    experience_data: ExperienceCreate,
    current_user: User = Depends(get_current_user),
    session: AsyncSession = Depends(DatabaseSession.get_session),
) -> Any:
    # Optional role check: if current_user.role not in ["creator", "admin"]: raise 403
    experience = await ExperienceService.create_experience(session, experience_data, creator_id=current_user.id)
    return create_response(
        data=ExperienceResponse.model_validate(experience).model_dump(),
        message="Experience created successfully",
        status="success"
    )


@router.put("/{experience_id}", response_model=APIResponse)
async def update_experience(
    experience_id: UUID,
    experience_data: ExperienceUpdate,
    current_user: User = Depends(get_current_user),
    session: AsyncSession = Depends(DatabaseSession.get_session),
) -> Any:
    experience = await ExperienceService.get_experience_by_id(session, experience_id)
    if not experience:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Experience with ID {experience_id} not found"
        )
        
    # Optional owner check: if str(experience.creator_id) != str(current_user.id) and current_user.role != "admin"
    
    updated_experience = await ExperienceService.update_experience(session, experience_id, experience_data)
    return create_response(
        data=ExperienceResponse.model_validate(updated_experience).model_dump(),
        message="Experience updated successfully"
    )
