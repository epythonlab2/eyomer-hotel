from contextlib import asynccontextmanager
import os

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .database import Base, engine, get_db
from .models import Reservation
from .schemas import ReservationCreate, ReservationCreated


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="Eyomer Hotel API",
    version="0.1.0",
    description="Public guest reservation request API. Requests require staff confirmation.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",") if origin.strip()],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post(
    "/api/reservations",
    response_model=ReservationCreated,
    status_code=status.HTTP_201_CREATED,
)
def create_reservation(payload: ReservationCreate, db: Session = Depends(get_db)):
    reservation = Reservation(**payload.model_dump(), status="pending")
    db.add(reservation)
    try:
        db.commit()
        db.refresh(reservation)
    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="The reservation request could not be saved. Please try again.",
        ) from None

    return ReservationCreated(
        reference=reservation.reference,
        status=reservation.status,
        check_in=reservation.check_in,
        check_out=reservation.check_out,
        message="Your request has been received. The hotel team must confirm availability.",
    )
