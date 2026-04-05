import { WebPartContext } from '@microsoft/sp-webpart-base';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { IActivo } from '../Interfaces/IActivo';

export class AssetService {
  private context: WebPartContext;

  constructor(context: WebPartContext) {
    this.context = context;
  }

  public async getActivos(): Promise<IActivo[]> {
    if (!this.context) {
      console.error("Error: El contexto no llegó al servicio.");
      return [];
    }

    // Usamos el ID que confirmamos en tu XML
    const listId = "09dcdc89-ad85-4f80-9362-95141d8cd7fa";
    const url = `${this.context.pageContext.web.absoluteUrl}/_api/web/lists(guid'${listId}')/items`;

    try {
      const response: SPHttpClientResponse = await this.context.spHttpClient.get(
        url,
        SPHttpClient.configurations.v1
      );

      if (!response.ok) {
        const errorDetalle = await response.json();
        // Esto te dirá el error real de SharePoint en la consola
        console.error("Error de SharePoint:", errorDetalle.error.message.value);
        return [];
      }

      const data = await response.json();
      
      return data.value.map((item: any) => {
        return {
          Id: item.Id,
          Title: item.Title || "Sin Nombre",
          // Ajuste para campos de tipo 'Choice' (Estado y Categoría)
          Categoria: item.Categoria?.Value || item.Categoria || "N/A",
          NumeroDeSerie: item.NumeroDeSerie || "S/N",
          CodigoDeActivo: item.CodigoDeActivo || "S/C",
          Estado: item.Estado?.Value || item.Estado || "Desconocido",
          Ubicacion: item.Ubicacion || "No asignada"
        } as IActivo;
      });

    } catch (error) {
      console.error("Error crítico en el servicio:", error);
      return [];
    }
  }
}