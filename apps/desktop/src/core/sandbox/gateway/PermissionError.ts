export class PermissionError extends Error {
  constructor(
    public readonly capability: string,
    public readonly method: string,
    public readonly required: string[]
  ) {
    super(
      `Insufficient permission for "${capability}.${method}".\n` +
      `Required: ${required.map((p) => `"${p}"`).join(" or ")}`
    );
    this.name = "PermissionError";
  }
}
