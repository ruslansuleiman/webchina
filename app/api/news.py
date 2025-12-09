from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database.session import get_db
from app.schemas.news import News, NewsCreate, NewsUpdate
from app.database.repositories.news import NewsRepository
from app.api.dependencies import get_current_verified_author, get_news_for_owner
from app.tasks.email_tasks import send_new_news_notification


router = APIRouter(prefix="/news", tags=["news"])

@router.post("/", response_model=News)
def create_news(
    news: NewsCreate,
    current_user: User = Depends(get_current_verified_author),
    db: Session = Depends(get_db)
):
    repo = NewsRepository(db)
    return repo.create(news, current_user.id)

@router.get("/", response_model=List[News])
def read_news(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    repo = NewsRepository(db)
    return repo.get_all(skip=skip, limit=limit)

@router.get("/{news_id}", response_model=News)
def read_news_item(
    news_id: int,
    db: Session = Depends(get_db)
):
    repo = NewsRepository(db)
    news = repo.get(news_id)
    if news is None:
        raise HTTPException(status_code=404, detail="News not found")
    return news

@router.put("/{news_id}", response_model=News)
def update_news(
    news: NewsUpdate,
    db_news: News = Depends(get_news_for_owner),  # Используем резолвер
    db: Session = Depends(get_db)
):
    repo = NewsRepository(db)
    return repo.update(db_news.id, news)

@router.delete("/{news_id}")
def delete_news(
    db_news: News = Depends(get_news_for_owner),  # Используем резолвер
    db: Session = Depends(get_db)
):
    repo = NewsRepository(db)
    success = repo.delete(db_news.id)
    if not success:
        raise HTTPException(status_code=404, detail="News not found")
    return {"message": "News and all comments deleted successfully"}



@router.post("/", response_model=News)
def create_news(
        news: NewsCreate,
        current_user: User = Depends(get_current_verified_author),
        news_repo: NewsRepository = Depends(get_news_repository)
):
    created_news = news_repo.create(news, current_user.id)

    # Запускаем фоновую задачу для уведомлений
    send_new_news_notification.delay(created_news.id)

    logger.info(f"Created news {created_news.id} and triggered notifications")

    return created_news