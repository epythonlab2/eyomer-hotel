from datetime import date, time
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator, model_validator

RoomType = Literal[
    "Standard Room",
    "Standard Double",
    "Deluxe Room",
    "Junior Suite",
    "Twin Bed Room",
]


class ReservationCreate(BaseModel):
    guest_name: str = Field(min_length=2, max_length=160)
    email: EmailStr
    phone: str = Field(min_length=5, max_length=40)
    room_type: RoomType
    check_in: date
    check_out: date
    arrival_time: time | None = None
    adults: int = Field(ge=1, le=12)
    children: int = Field(ge=0, le=12)
    airport_transfer: bool = False
    message: str | None = Field(default=None, max_length=2000)

    @field_validator("guest_name", "phone")
    @classmethod
    def strip_required_text(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("This field cannot be blank.")
        return cleaned

    @model_validator(mode="after")
    def validate_dates(self):
        if self.check_in < date.today():
            raise ValueError("Check-in cannot be in the past.")
        if self.check_out <= self.check_in:
            raise ValueError("Check-out must be later than check-in.")
        return self


class ReservationCreated(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    reference: str
    status: str
    check_in: date
    check_out: date
    message: str
