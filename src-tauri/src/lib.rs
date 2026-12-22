use serde::{Deserialize, Serialize};
use std::time::Duration;

#[derive(Serialize)]
struct ChatMessage {
    role: String,
    content: String,
}

#[derive(Serialize)]
struct OpenAiCompatRequest {
    model: String,
    messages: Vec<ChatMessage>,
    stream: bool,
}

#[derive(Deserialize)]
struct OpenAiChoiceMessage {
    content: Option<String>,
}

#[derive(Deserialize)]
struct OpenAiChoice {
    message: Option<OpenAiChoiceMessage>,
}

#[derive(Deserialize)]
struct OpenAiCompatResponse {
    choices: Option<Vec<OpenAiChoice>>,
}

#[tauri::command]
async fn check_backend_health(base_url: String) -> Result<bool, String> {
    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(5))
        .build()
        .map_err(|e| e.to_string())?;

    let trimmed = base_url.trim_end_matches('/');
    let tags_url = format!("{}/api/tags", trimmed);
    if let Ok(resp) = client.get(&tags_url).send().await {
        if resp.status().is_success() {
            return Ok(true);
        }
    }

    let models_url = format!("{}/models", trimmed);
    let resp = client.get(&models_url).send().await.map_err(|e| e.to_string())?;
    Ok(resp.status().is_success())
}

#[tauri::command]
async fn send_openai_compat_chat(
    base_url: String,
    model: String,
    prompt: String,
    api_key: Option<String>,
) -> Result<String, String> {
    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(120))
        .build()
        .map_err(|e| e.to_string())?;

    let url = format!("{}/chat/completions", base_url.trim_end_matches('/'));
    let payload = OpenAiCompatRequest {
        model,
        messages: vec![ChatMessage {
            role: "user".to_string(),
            content: prompt,
        }],
        stream: false,
    };

    let mut req = client.post(&url).json(&payload);
    if let Some(key) = api_key.filter(|k| !k.trim().is_empty()) {
        req = req.bearer_auth(key.trim());
    }

    let res = req.send().await.map_err(|e| e.to_string())?;
    if !res.status().is_success() {
        let status = res.status();
        let body = res.text().await.unwrap_or_default();
        return Err(format!("HTTP {}: {}", status, body));
    }

    let parsed: OpenAiCompatResponse = res.json().await.map_err(|e| e.to_string())?;
    let text = parsed
        .choices
        .and_then(|c| c.into_iter().next())
        .and_then(|c| c.message)
        .and_then(|m| m.content)
        .unwrap_or_default();

    Ok(text)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
  tauri::Builder::default()
    .setup(|app| {
      let level = if cfg!(debug_assertions) {
        log::LevelFilter::Info
      } else {
        log::LevelFilter::Warn
      };

      app.handle().plugin(
        tauri_plugin_log::Builder::default()
          .level(level)
          .build(),
      )?;
      Ok(())
    })
    .invoke_handler(tauri::generate_handler![
      check_backend_health,
      send_openai_compat_chat
    ])
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}
