import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.35.0:0',
  releaseNotes: {
    en_US: `Updates vLLM to **0.35.0**.

- New models: Kimi K3.1 Pro, Tencent HY4 and HY4 Flash, Thinking Machines Inkling 2, NVIDIA Nemotron Shortcut, MiniCPM5, IBM Granite Docling and more.
- Security fixes, including one that could expose one request's data to another during very large batches, and tighter limits on images, video and archives sent in requests.
- Custom configurations: Mamba1 models (including Jamba and Falcon Mamba), DBRX, TeleChat2/3, TeleFLM and OpenPangu-VL no longer load. Remove --mamba-cache-mode, --log-config-file and --disable-cascade-attn, and the lm-format-enforcer structured-output backend. LoRA adapters for the embedding and output layers now need --lora-enable-vocab-modules.

Full upstream changes: https://github.com/vllm-project/vllm/releases/tag/v0.35.0`,
    es_ES: `Actualiza vLLM a **0.35.0**.

- Nuevos modelos: Kimi K3.1 Pro, Tencent HY4 y HY4 Flash, Thinking Machines Inkling 2, NVIDIA Nemotron Shortcut, MiniCPM5, IBM Granite Docling y más.
- Correcciones de seguridad, entre ellas una que podía exponer los datos de una petición a otra en lotes muy grandes, y límites más estrictos para las imágenes, vídeos y archivos enviados en las peticiones.
- Configuraciones personalizadas: los modelos Mamba1 (incluidos Jamba y Falcon Mamba), DBRX, TeleChat2/3, TeleFLM y OpenPangu-VL ya no cargan. Elimine --mamba-cache-mode, --log-config-file y --disable-cascade-attn, y el backend de salida estructurada lm-format-enforcer. Los adaptadores LoRA para las capas de embedding y de salida ahora requieren --lora-enable-vocab-modules.

Cambios completos: https://github.com/vllm-project/vllm/releases/tag/v0.35.0`,
    de_DE: `Aktualisiert vLLM auf **0.35.0**.

- Neue Modelle: Kimi K3.1 Pro, Tencent HY4 und HY4 Flash, Thinking Machines Inkling 2, NVIDIA Nemotron Shortcut, MiniCPM5, IBM Granite Docling und weitere.
- Sicherheitskorrekturen, darunter eine, durch die bei sehr großen Batches Daten einer Anfrage an eine andere gelangen konnten, sowie strengere Grenzen für Bilder, Videos und Archive in Anfragen.
- Benutzerdefinierte Konfigurationen: Mamba1-Modelle (darunter Jamba und Falcon Mamba), DBRX, TeleChat2/3, TeleFLM und OpenPangu-VL laden nicht mehr. Entferne --mamba-cache-mode, --log-config-file und --disable-cascade-attn sowie das Structured-Output-Backend lm-format-enforcer. LoRA-Adapter für die Embedding- und Ausgabeschicht benötigen jetzt --lora-enable-vocab-modules.

Alle Upstream-Änderungen: https://github.com/vllm-project/vllm/releases/tag/v0.35.0`,
    pl_PL: `Aktualizuje vLLM do **0.35.0**.

- Nowe modele: Kimi K3.1 Pro, Tencent HY4 i HY4 Flash, Thinking Machines Inkling 2, NVIDIA Nemotron Shortcut, MiniCPM5, IBM Granite Docling i inne.
- Poprawki bezpieczeństwa, w tym jedna dotycząca błędu, przez który przy bardzo dużych partiach dane jednego żądania mogły trafić do innego, oraz ostrzejsze limity dla obrazów, wideo i archiwów przesyłanych w żądaniach.
- Własne konfiguracje: modele Mamba1 (w tym Jamba i Falcon Mamba), DBRX, TeleChat2/3, TeleFLM i OpenPangu-VL nie są już ładowane. Usuń --mamba-cache-mode, --log-config-file i --disable-cascade-attn oraz backend ustrukturyzowanego wyjścia lm-format-enforcer. Adaptery LoRA dla warstwy embedding i warstwy wyjściowej wymagają teraz --lora-enable-vocab-modules.

Pełna lista zmian upstream: https://github.com/vllm-project/vllm/releases/tag/v0.35.0`,
    fr_FR: `Met à jour vLLM vers **0.35.0**.

- Nouveaux modèles : Kimi K3.1 Pro, Tencent HY4 et HY4 Flash, Thinking Machines Inkling 2, NVIDIA Nemotron Shortcut, MiniCPM5, IBM Granite Docling et d'autres.
- Correctifs de sécurité, dont un pour une faille qui pouvait exposer les données d'une requête à une autre lors de très grands lots, et des limites plus strictes sur les images, vidéos et archives envoyées dans les requêtes.
- Configurations personnalisées : les modèles Mamba1 (dont Jamba et Falcon Mamba), DBRX, TeleChat2/3, TeleFLM et OpenPangu-VL ne se chargent plus. Retirez --mamba-cache-mode, --log-config-file et --disable-cascade-attn, ainsi que le backend de sortie structurée lm-format-enforcer. Les adaptateurs LoRA des couches d'embedding et de sortie nécessitent désormais --lora-enable-vocab-modules.

Toutes les modifications en amont : https://github.com/vllm-project/vllm/releases/tag/v0.35.0`,
  },
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})
