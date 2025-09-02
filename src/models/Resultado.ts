export class Resultado {
  constructor(
    public golesLocal: number,
    public golesVisitante: number
  ) { }

  public toString(): string {
    return `${this.golesLocal} - ${this.golesVisitante}`;
  }
}
