import { describe, it, expect, vi, beforeEach } from "vitest";
import { invoke } from "@tauri-apps/api/core";
import { DEFAULT_PROVIDERS, checkBackend, sendChat } from "./tauriAi";

vi.mock("@tauri-apps/api/core", () => ({
  invoke: vi.fn(),
}));

describe("tauriAi service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("exposes Ollama and FreeLLMAPI default providers", () => {
    expect(DEFAULT_PROVIDERS).toHaveLength(2);
    expect(DEFAULT_PROVIDERS[0].baseUrl).toBe("http://127.0.0.1:37222");
    expect(DEFAULT_PROVIDERS[1].baseUrl).toBe("http://127.0.0.1:31415/v1");
  });

  it("invokes check_backend_health with baseUrl", async () => {
    vi.mocked(invoke).mockResolvedValueOnce(true);
    const ok = await checkBackend("http://127.0.0.1:37222");
    expect(ok).toBe(true);
    expect(invoke).toHaveBeenCalledWith("check_backend_health", {
      baseUrl: "http://127.0.0.1:37222",
    });
  });

  it("invokes send_openai_compat_chat with params", async () => {
    vi.mocked(invoke).mockResolvedValueOnce("OK");
    const params = {
      baseUrl: "http://127.0.0.1:31415/v1",
      model: "qwen3-coder-plus",
      prompt: "Ping",
    };
    const reply = await sendChat(params);
    expect(reply).toBe("OK");
    expect(invoke).toHaveBeenCalledWith("send_openai_compat_chat", params);
  });
});
