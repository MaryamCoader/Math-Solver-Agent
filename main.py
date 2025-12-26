"""
MathSolverAgent - FastAPI Application
Serves the React frontend and provides the math solving API
"""
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pathlib import Path
import uvicorn

from config import settings
from math_agent import get_math_agent

# Initialize FastAPI app
app = FastAPI(
    title="MathSolverAgent",
    description="AI-powered math problem solver with step-by-step explanations",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Static files directory
STATIC_DIR = Path(__file__).parent / "static" / "assets"
ASSETS_DIR = STATIC_DIR / "assets"


# Request/Response models
class MathProblemRequest(BaseModel):
    """Request model for math problem"""
    problem: str
    stream: bool = True


class MathSolutionResponse(BaseModel):
    """Response model for math solution"""
    solution: str
    success: bool = True
    error: str | None = None


# API Endpoints
@app.post("/api/solve")
async def solve_math_problem(request: MathProblemRequest):
    """
    Solve a math problem and return step-by-step solution

    - **problem**: The math problem to solve
    - **stream**: Whether to stream the response (default: True)
    """
    if not request.problem.strip():
        raise HTTPException(status_code=400, detail="Problem cannot be empty")

    try:
        agent = get_math_agent()

        if request.stream:
            # Return streaming response
            async def generate():
                async for chunk in agent.solve_stream(request.problem):
                    yield chunk

            return StreamingResponse(
                generate(),
                media_type="text/plain"
            )
        else:
            # Return complete response
            solution = agent.solve(request.problem)
            return MathSolutionResponse(solution=solution)

    except ValueError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"An error occurred while solving the problem: {str(e)}"
        )


@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "MathSolverAgent",
        "version": "1.0.0"
    }


# Serve static files (React build)
if ASSETS_DIR.exists():
    app.mount("/assets", StaticFiles(directory=ASSETS_DIR), name="assets")


@app.get("/{full_path:path}")
async def serve_frontend(full_path: str):
    """Serve the React frontend application"""
    # Try to serve the requested file
    file_path = STATIC_DIR / full_path

    if file_path.exists() and file_path.is_file():
        return FileResponse(file_path)

    # Fall back to index.html for SPA routing
    index_path = STATIC_DIR / "index.html"
    if index_path.exists():
        return FileResponse(index_path)

    # If no frontend build exists, return a simple message
    return {
        "message": "MathSolverAgent API is running!",
        "docs": "/docs",
        "note": "Frontend not built. Run 'npm run build' in mathmate-ui directory."
    }


if __name__ == "__main__":
    print("\n" + "="*60)
    print("  MathSolverAgent - AI Math Problem Solver")
    print("="*60)
    print(f"\n  Server starting at: http://localhost:{settings.PORT}")
    print(f"  API Documentation:  http://localhost:{settings.PORT}/docs")
    print(f"  Debug Mode: {settings.DEBUG}")
    print("\n" + "="*60 + "\n")

    uvicorn.run(
        "main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG
    )
