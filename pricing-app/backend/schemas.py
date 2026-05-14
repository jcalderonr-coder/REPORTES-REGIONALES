from pydantic import BaseModel
from typing import List, Optional

class ResultRow(BaseModel):
    id: int
    clave_articulo: Optional[str] = None
    nombre_articulo: Optional[str] = None
    minimo: Optional[float] = None
    segundo_minimo: Optional[float] = None
    contar: Optional[int] = None
    n: Optional[int] = None
    tipo_precio: Optional[str] = None
    sucursal: Optional[str] = None
    competencia: Optional[str] = None
    ticket: Optional[str] = None
    tope_1: Optional[str] = None
    tope_2: Optional[str] = None
    tope_3: Optional[str] = None
    precio_final_s1: Optional[float] = None
    margen_s1: Optional[float] = None
    precio_final_s2: Optional[float] = None
    margen_s2: Optional[float] = None
    precio_final_s3: Optional[float] = None
    margen_s3: Optional[float] = None
    linea: Optional[str] = None
    sublinea: Optional[str] = None
    tipo_chequeo: Optional[str] = None

    class Config:
        from_attributes = True

class UpdateRow(BaseModel):
    n: Optional[int] = None
    precio_final_s1: Optional[float] = None
    precio_final_s2: Optional[float] = None
    precio_final_s3: Optional[float] = None

class HistoryRow(BaseModel):
    id: int
    fecha: str
    usuario: str
    claves_ajustadas: int
    segmentos: str
    estatus: str

    class Config:
        from_attributes = True

class HistoryDetailRow(BaseModel):
    id: int
    clave_articulo: Optional[str] = None
    nombre_articulo: Optional[str] = None
    minimo: Optional[float] = None
    segundo_minimo: Optional[float] = None
    contar: Optional[int] = None
    n: Optional[int] = None
    tipo_precio: Optional[str] = None
    sucursal: Optional[str] = None
    competencia: Optional[str] = None
    ticket: Optional[str] = None
    tope_1: Optional[str] = None
    tope_2: Optional[str] = None
    tope_3: Optional[str] = None
    precio_final_s1: Optional[float] = None
    margen_s1: Optional[float] = None
    precio_final_s2: Optional[float] = None
    margen_s2: Optional[float] = None
    precio_final_s3: Optional[float] = None
    margen_s3: Optional[float] = None

    class Config:
        from_attributes = True
