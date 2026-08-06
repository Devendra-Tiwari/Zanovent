from fastapi import FastAPI

app = FastAPI(
    title="Zanovent API",
    description="Backend API for Zanovent AI Operating System",
    version="0.1.0"
)


@app.get("/")
async def root():
    return {
        "application": "Zanovent",
        "status": "running",
        "version": "0.1.0",
        "message": "Welcome to Zanovent 🚀"
    }


@app.get("/health")
async def health():
    return {
        "status": "healthy"
    }