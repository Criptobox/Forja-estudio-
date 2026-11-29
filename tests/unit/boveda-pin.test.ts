/** Forja IA — Política del PIN de la bóveda (auditoría v4.71.3, Fase 2 ítem 17).
 *
 * La cripto ya era sólida (AES-GCM + PBKDF2 150k); la pieza débil era la
 * política: un PIN de 4 caracteres son 10.000 combinaciones. El mínimo ahora
 * es 6, y la bóveda se propone por defecto al guardar la primera clave.
 */
import { describe, it, expect, beforeEach, vi } from "vitest";

/* El entorno de tests es node, sin Web Storage: la bóveda lo usa para el
 * blob cifrado (localStorage) y la sesión (sessionStorage). Stub en memoria,
 * antes de importar los módulos que los tocan. */
const memoria = new Map<string, string>();
const memoriaSesion = new Map<string, string>();
vi.stubGlobal("localStorage", {
  getItem: (k: string) => memoria.get(k) ?? null,
  setItem: (k: string, v: string) => void memoria.set(k, v),
  removeItem: (k: string) => void memoria.delete(k),
});
vi.stubGlobal("sessionStorage", {
  getItem: (k: string) => memoriaSesion.get(k) ?? null,
  setItem: (k: string, v: string) => void memoriaSesion.set(k, v),
  removeItem: (k: string) => void memoriaSesion.delete(k),
});

const { setVaultPin, unlockVault, vaultEnabled, useVault } = await import(
  "../../src/lib/forja/vault"
);
const { useForja } = await import("../../src/lib/forja/store");

beforeEach(() => {
  memoria.clear();
  memoriaSesion.clear();
  useVault.setState({ enabled: false, unlocked: false });
});

describe("PIN mínimo de 6 caracteres", () => {
  it("rechaza un PIN de 4 caracteres (el mínimo antiguo, marcado débil por la auditoría)", async () => {
    await expect(setVaultPin("1234")).rejects.toThrow("al menos 6 caracteres");
  });

  it("rechaza también un PIN de 5 caracteres", async () => {
    await expect(setVaultPin("12345")).rejects.toThrow("al menos 6 caracteres");
  });

  it("acepta 6 caracteres y deja la bóveda activa", async () => {
    await setVaultPin("654321");
    expect(vaultEnabled()).toBe(true);
    expect(useVault.getState().enabled).toBe(true);
    expect(useVault.getState().unlocked).toBe(true);
  });
});

describe("la bóveda cifra lo que hay al activarla", () => {
  it("al activar el PIN, la clave del proveedor sale del store y queda en el blob", async () => {
    useForja.setState((s) => ({
      providers: {
        ...s.providers,
        gemini: { ...s.providers.gemini, apiKey: "AIzaSyClaveDePrueba123", enabled: true },
      },
    }));
    await setVaultPin("pin-seis");
    expect(useForja.getState().providers.gemini.apiKey).toBe("");
    expect(memoria.get("forja-vault-v1")).toBeTruthy();
    expect(memoria.get("forja-vault-v1")).not.toContain("AIzaSyClaveDePrueba123");
  });

  it("unlockVault con el PIN correcto devuelve la clave al store; con uno malo, no", async () => {
    useForja.setState((s) => ({
      providers: {
        ...s.providers,
        gemini: { ...s.providers.gemini, apiKey: "AIzaSyClaveDePrueba123", enabled: true },
      },
    }));
    await setVaultPin("pin-seis");
    useVault.setState({ unlocked: false });

    const mal = await unlockVault("pin-malo");
    expect(mal).toBe(false);
    expect(useForja.getState().providers.gemini.apiKey).toBe("");

    const bien = await unlockVault("pin-seis");
    expect(bien).toBe(true);
    expect(useForja.getState().providers.gemini.apiKey).toBe("AIzaSyClaveDePrueba123");
  });
});
