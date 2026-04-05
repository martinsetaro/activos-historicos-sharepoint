export interface IAsignacion {
    Id: number;
    IdRegistro: string;
    
    // Objeto para la columna de búsqueda (Lookup)
    IdActivo: {
        Id: number;
        Title: string; // Trae el Título del activo vinculado
    };

    // Objeto para la columna de Persona/Grupo
    Empleado: {
        Id: number;
        Title: string; // Nombre del empleado
        EMail: string; // Correo para el Dashboard
    };

    FechaDeEntrega: string;
    FechaDeDevolucion?: string; // Opcional por si aún no se devolvió
    Observaciones: string;
}