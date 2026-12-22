// أنواع المساعدة للاتصال المحلي
export interface LocalAPIResponse {
  models: string[];
  status: 'ok' | 'error';
  error?: string;
}

// التحقق من صحة اسم النموذج (يمنع path traversal)
function isValidModelName(name: string): boolean {
  return /^[a-zA-Z0-9._-]+$/.test(name);
}

// الاتصال بـ Ollama at 127.0.0.1:37222
export async function connectOllama(baseUrl: string = 'http://127.0.0.1:37222', timeout = 30000): Promise<LocalAPIResponse> {
  const normalizedBaseUrl = baseUrl.startsWith('http') ? baseUrl : `http://${baseUrl}`;

  // فحص الاستضافة - يجب أن يكون 127.0.0.1 أو localhost فقط
  const hostname = new URL(normalizedBaseUrl).hostname;
  if (hostname !== '127.0.0.1' && hostname !== 'localhost') {
    throw new Error('Host must be 127.0.0.1 or localhost for security reasons');
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    const response = await fetch(`${normalizedBaseUrl}/api/tags`, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
      },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.status}`);
    }

    const data = await response.json();

    // Ollama returns { models: [{ name: string, ... }] }
    if (!data || !data.models || !Array.isArray(data.models)) {
      throw new Error('Invalid Ollama response format');
    }

    // استخراج أسماء النماذج والتحقق من صحتها
    const modelNames: string[] = [];
    for (const model of data.models) {
      const name = model.name || model;
      if (typeof name !== 'string') {
        throw new Error('Invalid model name format');
      }
      if (!isValidModelName(name)) {
        throw new Error(`Invalid model name: ${name}`);
      }
      modelNames.push(name);
    }

    return { models: modelNames, status: 'ok' };
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('Request to Ollama timed out');
    }
    throw error;
  }
}

// الاتصال بـ FreeLLMAPI at 127.0.0.1:31415
export async function connectFreeLLMAPI(baseUrl: string = 'http://127.0.0.1:31415', timeout = 30000): Promise<LocalAPIResponse> {
  const normalizedBaseUrl = baseUrl.startsWith('http') ? baseUrl : `http://${baseUrl}`;

  // فحص الاستضافة - يجب أن يكون 127.0.0.1 أو localhost فقط
  const hostname = new URL(normalizedBaseUrl).hostname;
  if (hostname !== '127.0.0.1' && hostname !== 'localhost') {
    throw new Error('Host must be 127.0.0.1 or localhost for security reasons');
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    const response = await fetch(`${normalizedBaseUrl}/v1/models`, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
      },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`FreeLLMAPI API error: ${response.status}`);
    }

    const data = await response.json();

    // FreeLLMAPI response format: { data: [{ id: string, ... }, ...] }
    if (!data || !data.data || !Array.isArray(data.data)) {
      throw new Error('Invalid FreeLLMAPI response format');
    }

    // التحقق من صحة أسماء النماذج - منع path traversal
    const modelNames: string[] = [];
    for (const model of data.data) {
      const id = model.id;
      if (id && typeof id !== 'string') {
        throw new Error('Invalid model id format');
      }
      if (id && !isValidModelName(id)) {
        throw new Error(`Invalid model id: ${id}`);
      }
      if (id) modelNames.push(id);
    }

    return { models: modelNames, status: 'ok' };
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('Request to FreeLLMAPI timed out');
    }
    throw error;
  }
}

// اختبار الاتصال بالصحة (health check)
export async function healthCheckOllama(baseUrl: string = 'http://127.0.0.1:37222'): Promise<boolean> {
  try {
    await connectOllama(baseUrl, 5000);
    return true;
  } catch {
    return false;
  }
}

export async function healthCheckFreeLLMAPI(baseUrl: string = 'http://127.0.0.1:31415'): Promise<boolean> {
  try {
    await connectFreeLLMAPI(baseUrl, 5000);
    return true;
  } catch {
    return false;
  }
}

// Import for use in other modules