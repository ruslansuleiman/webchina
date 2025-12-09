from fastapi import FastAPI
from app.api import users, news, comments

app = FastAPI(
    title=\"News CRUD API\", 
    description=\"CRUD API for News, Users and Comments\",
    version=\"1.0.0\"
)

# Include routers
app.include_router(users.router, prefix=\"/api/v1\")
app.include_router(news.router, prefix=\"/api/v1\") 
app.include_router(comments.router, prefix=\"/api/v1\")

@app.get(\"/\")
def read_root():
    return {\"message\": \"News CRUD API is running\"}

@app.get(\"/health\")
def health_check():
    return {\"status\": \"healthy\"}
