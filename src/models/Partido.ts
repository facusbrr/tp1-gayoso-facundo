import type { IIdentificable } from "../interfaces/IIdentificable";
import { Deporte } from "./Deporte";
import { Equipo } from "./Equipo";
import { Resultado } from "./Resultado";


export class Partido implements IIdentificable {
  public resultado?: Resultado;

  constructor(
    public readonly id: string,
    public local: Equipo,
    public visitante: Equipo,
    public deporte: Deporte
  ) {
    if (local.id === visitante.id) {
      throw new Error("Un equipo no puede jugar contra sí mismo.");
    }
  }

  public jugar(): Resultado {
    console.log(`\n▶️  Simulando partido: ${this.local.nombre} vs ${this.visitante.nombre}...`);

    const localEsValido = this.deporte.validar(this.local);
    const visitanteEsValido = this.deporte.validar(this.visitante);

    if (!localEsValido || !visitanteEsValido) {
      throw new Error("No se puede jugar el partido, uno o ambos equipos no son válidos para este deporte.");
    }

    const golesLocal = Math.floor(Math.random() * 5);
    const golesVisitante = Math.floor(Math.random() * 5);

    this.resultado = new Resultado(golesLocal, golesVisitante);
    console.log(`✅ ¡Partido finalizado! Resultado: ${this.resultado.toString()}`);

    return this.resultado;
  }

  public toString(): string {
    const estado = this.resultado
      ? `Finalizado: ${this.resultado.toString()}`
      : 'Programado';

    return `Partido [${this.deporte.nombre}] (ID: ${this.id}): ${this.local.nombre} vs ${this.visitante.nombre} -> ${estado}`;
  }
}
