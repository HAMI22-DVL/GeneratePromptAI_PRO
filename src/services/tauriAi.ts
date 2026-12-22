import { invoke } from "@tauri-apps/api/core";

export type ProviderTarget = {
  id: "ollama" | "freellmapi";
  label: string;
  baseUrl: string;
  defaultModel: string;
  apiKey?: string;
};

export const DEFAULT_PROVIDERS: ProviderTarget[] = [
  {
    id: "ollama",
    label: "Ollama Local",
    baseUrl: "http://127.0.0.1:37222",
    defaultModel: "qwen2.5-coder:7b",
  },
  {
    id: "freellmapi",
    label: "FreeLLMAPI",
    baseUrl: "http://127.0.0.1:31415/v1",
    defaultModel: "qwen3-coder-plus",
  },
];

export async function checkBackend(baseUrl: string): Promise<boolean> {
  return invoke<boolean>("check_backend_health", { baseUrl });
}

export async function sendChat(params: {
  baseUrl: string;
  model: string;
  prompt: string;
  apiKey?: string;
}): Promise<string> {
  return invoke<string>("send_openai_compat_chat", params);
}
