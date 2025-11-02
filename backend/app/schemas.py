from pydantic import BaseModel
from typing import Optional

class PredictRequest(BaseModel):
    brand: Optional[str]
    model: Optional[str]
    processor: Optional[str]
    ram: Optional[float]
    storage: Optional[float]
    storageType: Optional[str]
    manufactureDate: Optional[str]  # ISO date string YYYY-MM-DD
    condition: Optional[str]
    repairs: Optional[float]
    repairedParts: Optional[str]
