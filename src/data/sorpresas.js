// Punto de entrada de los datos: mantiene estable la importaci?n existente.
import { sorpresasOctubreNoviembre } from './sorpresasOctubreNoviembre'
import { sorpresasDiciembre } from './sorpresasDiciembre'
import { sorpresasEnero } from './sorpresasEnero'
import { sorpresasFebrero } from './sorpresasFebrero'

export const sorpresas = [
    ...sorpresasOctubreNoviembre,
    ...sorpresasDiciembre,
    ...sorpresasEnero,
    ...sorpresasFebrero
]
