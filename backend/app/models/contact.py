import re
from html import escape
from typing import Self

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator


class ContactRequest(BaseModel):
    """Support the short form and contacts from the previous site."""

    model_config = ConfigDict(str_strip_whitespace=True)
    name: str = Field(default="", max_length=100)
    phone: str = Field(default="", max_length=24)
    email: str = Field(default="", max_length=254)
    location: str = Field(default="", max_length=200)
    propertyType: str = Field(default="", max_length=100)
    rooms: str = Field(default="", max_length=50)
    service: str = Field(default="", max_length=180)
    message: str = Field(default="", max_length=4000)

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        digits = re.sub(r"[\s-]", "", value)
        if digits and not re.fullmatch(r"01[016789][0-9]{7,8}", digits):
            raise ValueError("올바른 휴대폰 번호를 입력해 주세요.")
        return digits

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        if value and not re.fullmatch(r"[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+", value):
            raise ValueError("올바른 이메일을 입력해 주세요.")
        return value

    @model_validator(mode="after")
    def check_contact(self) -> Self:
        if not self.email and not self.phone:
            raise ValueError("휴대폰 번호 또는 이메일이 필요합니다.")
        return self

    def html_copy(self) -> Self:
        return self.model_copy(update={k: escape(v) for k, v in self.model_dump().items()})


class ContactResponse(BaseModel):
    success: bool
    message: str
