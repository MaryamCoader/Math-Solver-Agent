"""
Configuration settings for MathSolverAgent
"""
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

class Settings:
    """Application settings loaded from environment variables"""

    # API Configuration
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")

    # Server Configuration
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", "8000"))
    DEBUG: bool = os.getenv("DEBUG", "True").lower() == "true"

    # Model Configuration
    MODEL_NAME: str = os.getenv("MODEL_NAME", "gpt-4.1-mini")

    @classmethod
    def validate(cls) -> bool:
        """Validate that required configuration is set"""
        if not cls.OPENAI_API_KEY:
            raise ValueError(
                "OPENAI_API_KEY is not set. Please set it in your .env file."
            )
        return True

settings = Settings()
