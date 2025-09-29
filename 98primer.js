function generarReporte(datos) {
    let reporte = "Reporte de Ventas:\n";
    let totalVentas = 0;
  
    datos.forEach((item, index) => {
      const totalItem = item.cantidad * item.precioUnitario;
      totalVentas += totalItem;
      reporte += `${index + 1}. Producto: ${item.producto}\n`;
      reporte += `   Cantidad: ${item.cantidad}\n`;
      reporte += `   Precio Unitario: $${item.precioUnitario}\n`;
      reporte += `   Total: $${totalItem}\n\n`;
    });
  
    reporte += `Total general de ventas: $${totalVentas}\n`;
  
    return reporte;
  }
  