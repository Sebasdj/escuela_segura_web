// | id_caso          | INT              | PK, AUTO_INCREMENT             | Identificador único del caso.          |
// | ---------------- | ---------------- | ------------------------------ | -------------------------------------- |
// | id_incidente     | INT              | FK → incidentes.id_incidente   | Tipo de incidente ocurrido.            |
// | id_expediente    | INT              | FK → expedientes.id_expediente | Expediente del estudiante involucrado. |
// | id_personal      | INT              | FK → personal.id_personal      | Personal que registró el caso.         |
// | fecha_suceso     | DATE             | NOT NULL                       | Fecha en que ocurrió el incidente.     |
// | fecha_creacion   | DATETIME         | DEFAULT CURRENT_TIMESTAMP      | Fecha en que se registró el caso.      |
// | acciones_tomadas | TEXT             | NULL                           | Acciones aplicadas tras el incidente.  |
// | observaciones    | TEXT             | NULL                           | Observaciones adicionales.             |

export interface IncidentCase {
  incidentCaseId: number
  incidentId: number
  studentRecordId: number
  staffId: number
  incidentDate: string
  creationDate: string
  actionsTaken?: string
  observations?: string
}