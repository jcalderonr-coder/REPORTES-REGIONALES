import models

def recalculate_row(row: models.ResultadoBaseB):
    """
    Recalculate margins and topes based on updated n or final prices.
    Simulates Excel formulas.
    """
    minimo = row.minimo if row.minimo and row.minimo > 0 else 0
    
    if minimo > 0:
        if row.precio_final_s1 and row.precio_final_s1 > 0:
            row.margen_s1 = round(((row.precio_final_s1 - minimo) / row.precio_final_s1) * 100, 2)
        if row.precio_final_s2 and row.precio_final_s2 > 0:
            row.margen_s2 = round(((row.precio_final_s2 - minimo) / row.precio_final_s2) * 100, 2)
        if row.precio_final_s3 and row.precio_final_s3 > 0:
            row.margen_s3 = round(((row.precio_final_s3 - minimo) / row.precio_final_s3) * 100, 2)
            
    # Topes logic (simplified: if final price > minimo * 1.5 then Topar)
    # In real logic this depends on $KR5 (which is another complex column)
    limite_tope = minimo * 1.5 if minimo > 0 else 99999
    
    row.tope_1 = "Topar" if (row.precio_final_s1 and row.precio_final_s1 > limite_tope) else "Ok"
    row.tope_2 = "Topar" if (row.precio_final_s2 and row.precio_final_s2 > limite_tope) else "Ok"
    row.tope_3 = "Topar" if (row.precio_final_s3 and row.precio_final_s3 > limite_tope) else "Ok"
    
    return row
