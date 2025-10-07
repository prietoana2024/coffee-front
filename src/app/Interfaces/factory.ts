export interface Factory {
    id: number,
    reference:string,
    value: number,
    description: string,
    idPaypad: number,
    dateCreated: string,
    idCategory: number,
    isEmpty?: boolean; // Propiedad opcional para filas vacías

}
