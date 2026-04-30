from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
import logging
from datetime import datetime
from typing import Dict, Any
import httpx
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Al Huda Gallery Backend API",
    description="Backend services for Al Huda Gallery - Women's Balochi Dress Platform",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import and register skills that might need initialization
from src.backend.skills.constitution_check.skill import constitution_check_skill

# Import and register routes
from src.backend.routes.favorites_routes import router as favorites_router
from src.backend.routes.search_routes import router as search_router
from src.backend.routes.inventory_routes import router as inventory_router
from src.backend.routes.order_routes import router as order_router

@app.on_event("startup")
async def startup_event():
    """
    Startup event to run constitution check and other initializations
    """
    logger.info("Starting up Al Huda Gallery Backend...")

    # Run constitution check as the first thing when backend boots
    try:
        constitution_result = constitution_check_skill.execute()
        logger.info(f"Constitution check completed: {constitution_result}")
    except Exception as e:
        logger.error(f"Error during constitution check: {str(e)}")

    logger.info("Backend startup complete")


# Register routes
app.include_router(favorites_router)
app.include_router(search_router)
app.include_router(inventory_router)
app.include_router(order_router)


@app.get("/")
async def root():
    """
    Root endpoint to verify the backend is running
    """
    return {
        "message": "Al Huda Gallery Backend is running",
        "timestamp": datetime.utcnow().isoformat(),
        "service": "al-huda-gallery-backend"
    }


@app.get("/health", response_model=Dict[str, Any])
async def health_check():
    """
    Health check endpoint that verifies the connection to Supabase and Cloudinary
    """
    health_status = {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "service": "al-huda-gallery-backend",
        "checks": {
            "database_connection": False,
            "storage_connection": False,
            "external_services": {}
        }
    }

    # Check Supabase connection if configured
    supabase_url = os.getenv("SUPABASE_URL")
    supabase_key = os.getenv("SUPABASE_KEY")

    if supabase_url and supabase_key:
        try:
            # Simple check to see if Supabase is accessible
            async with httpx.AsyncClient() as client:
                headers = {"apikey": supabase_key, "Authorization": f"Bearer {supabase_key}"}
                # Try to access a basic endpoint to verify connectivity
                response = await client.get(
                    f"{supabase_url}/rest/v1/",
                    headers=headers,
                    timeout=5.0
                )

                if response.status_code in [200, 404]:  # 404 is OK, means service is reachable
                    health_status["checks"]["database_connection"] = True
                    logger.info("Supabase connection: OK")
                else:
                    logger.warning(f"Supabase connection failed with status: {response.status_code}")
        except Exception as e:
            logger.error(f"Supabase connection error: {str(e)}")
    else:
        logger.warning("Supabase not configured, skipping database check")

    # Check Cloudinary connection if configured
    cloudinary_cloud_name = os.getenv("CLOUDINARY_CLOUD_NAME")
    cloudinary_api_key = os.getenv("CLOUDINARY_API_KEY")

    if cloudinary_cloud_name and cloudinary_api_key:
        try:
            # Try to ping Cloudinary's API to verify connectivity
            async with httpx.AsyncClient() as client:
                response = await client.get(
                    f"https://api.cloudinary.com/v1.1/{cloudinary_cloud_name}/ping",
                    timeout=5.0
                )

                if response.status_code == 200:
                    health_status["checks"]["storage_connection"] = True
                    logger.info("Cloudinary connection: OK")
                else:
                    logger.warning(f"Cloudinary connection failed with status: {response.status_code}")
        except Exception as e:
            logger.error(f"Cloudinary connection error: {str(e)}")
    else:
        logger.warning("Cloudinary not configured, skipping storage check")

    # Overall health status
    database_configured = bool(supabase_url and supabase_key)
    storage_configured = bool(cloudinary_cloud_name and cloudinary_api_key)

    # If both services are configured, both should be healthy
    if database_configured and storage_configured:
        health_status["overall_status"] = (
            health_status["checks"]["database_connection"] and
            health_status["checks"]["storage_connection"]
        )
    # If only one is configured, that one should be healthy
    elif database_configured:
        health_status["overall_status"] = health_status["checks"]["database_connection"]
    elif storage_configured:
        health_status["overall_status"] = health_status["checks"]["storage_connection"]
    # If neither is configured, mark as healthy (optional services)
    else:
        health_status["overall_status"] = True

    if health_status["overall_status"]:
        health_status["status"] = "healthy"
    else:
        health_status["status"] = "degraded"

    return health_status


@app.get("/ready")
async def readiness_check():
    """
    Readiness check endpoint to indicate if the service is ready to serve traffic
    """
    # For now, use the same logic as health check
    # In a more complex app, this might check for additional readiness conditions
    return await health_check()


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=int(os.getenv("BACKEND_PORT", 8000)),
        reload=os.getenv("DEV_MODE", "false").lower() == "true"
    )
