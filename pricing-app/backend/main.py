from fastapi import FastAPI, UploadFile, File, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime
import os

import models, schemas
from database import engine, get_db, Base
from services.excel_reader import process_uploaded_base_a
from services.calculation_engine import recalculate_row

# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Pricing Application API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/upload-base-a")
async def upload_base_a(file: UploadFile = File(...), db: Session = Depends(get_db)):
    # Save file to storage/uploads
    os.makedirs("storage/uploads", exist_ok=True)
    file_path = f"storage/uploads/{file.filename}"
    with open(file_path, "wb") as f:
        f.write(await file.read())
    
    # Process it
    resumen, file_id = process_uploaded_base_a(file_path, "UsuarioDemo", db)
    return {"message": "File processed", "resumen": resumen, "file_id": file_id}

@app.get("/results/{file_id}", response_model=list[schemas.ResultRow])
def get_results(file_id: int, db: Session = Depends(get_db)):
    results = db.query(models.ResultadoBaseB).filter(models.ResultadoBaseB.id_archivo == file_id).all()
    return results

@app.patch("/results/{row_id}")
def update_result(row_id: int, update_data: schemas.UpdateRow, db: Session = Depends(get_db)):
    row = db.query(models.ResultadoBaseB).filter(models.ResultadoBaseB.id == row_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Row not found")
    
    # Update fields
    update_dict = update_data.model_dump(exclude_unset=True)
    for key, value in update_dict.items():
        setattr(row, key, value)
    
    row.editado_manual = 1
    
    # Recalculate margins and topes
    recalculate_row(row)
    
    db.commit()
    db.refresh(row)
    return row

@app.post("/save/{file_id}")
def save_results(file_id: int, db: Session = Depends(get_db)):
    archivo = db.query(models.ArchivoCargado).filter(models.ArchivoCargado.id == file_id).first()
    if not archivo:
        raise HTTPException(status_code=404, detail="File not found")
    
    # Update status
    archivo.estatus = "Guardado"
    
    # Create History record
    history = models.HistorialAjuste(
        id_archivo=file_id,
        fecha=datetime.now().strftime("%d/%m/%Y %H:%M:%S"),
        usuario=archivo.usuario,
        claves_ajustadas=db.query(models.ResultadoBaseB).filter(models.ResultadoBaseB.id_archivo == file_id, models.ResultadoBaseB.editado_manual == 1).count(),
        segmentos="Segmento 1, Segmento 2, Segmento 3", # Simplified for MVP
        estatus="Aplicado"
    )
    db.add(history)
    db.commit()
    db.refresh(history)
    
    # Create details
    results = db.query(models.ResultadoBaseB).filter(models.ResultadoBaseB.id_archivo == file_id).all()
    for res in results:
        detail = models.HistorialAjusteDetalle(
            id_historial=history.id,
            clave_articulo=res.clave_articulo,
            nombre_articulo=res.nombre_articulo,
            minimo=res.minimo,
            segundo_minimo=res.segundo_minimo,
            contar=res.contar,
            n=res.n,
            tipo_precio=res.tipo_precio,
            sucursal=res.sucursal,
            competencia=res.competencia,
            ticket=res.ticket,
            tope_1=res.tope_1,
            tope_2=res.tope_2,
            tope_3=res.tope_3,
            precio_final_s1=res.precio_final_s1,
            margen_s1=res.margen_s1,
            precio_final_s2=res.precio_final_s2,
            margen_s2=res.margen_s2,
            precio_final_s3=res.precio_final_s3,
            margen_s3=res.margen_s3
        )
        db.add(detail)
    db.commit()
    
    return {"message": "Guardado exitosamente", "history_id": history.id}

@app.get("/history", response_model=list[schemas.HistoryRow])
def get_history(db: Session = Depends(get_db)):
    return db.query(models.HistorialAjuste).order_by(models.HistorialAjuste.id.desc()).all()

@app.get("/history/{history_id}/detail", response_model=list[schemas.HistoryDetailRow])
def get_history_detail(history_id: int, db: Session = Depends(get_db)):
    return db.query(models.HistorialAjusteDetalle).filter(models.HistorialAjusteDetalle.id_historial == history_id).all()
