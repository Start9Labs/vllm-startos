import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.36.0:0',
  releaseNotes: {
    en_US: `Updates vLLM to **0.36.0**.

- **New models** for Custom configurations: Qwen4 MoE, Molmo3, Cohere Transcribe 2.0 and Sirocco-ASR-v1, among others.
- **Performance:** faster top-k and top-p sampling on NVIDIA GPUs, and faster image handling in Gemma 4.
- **API errors:** a request with an unreachable media URL now returns HTTP 422, and an out-of-range top_k returns HTTP 400.
- **H100 and H200:** with an FP8 KV cache, the first request that reuses a cached prompt can be slow while vLLM compiles a kernel.
- **Custom configurations:** some options now stop vLLM from starting. Before updating, use Set Model to remove --linear-backend exllama, --video-pruning-rate if the model does not support the selected pruning method (including text-only models), --enable-eplb combined with LoRA, and a positive --prefix-cache-retention-interval on Mamba and hybrid Mamba models. If vLLM fails to start after updating, use Set Model to correct the saved arguments.

[Full upstream release notes](https://github.com/vllm-project/vllm/releases/tag/v0.36.0)`,
    es_ES: `Actualiza vLLM a **0.36.0**.

- **Nuevos modelos** para configuraciones personalizadas: Qwen4 MoE, Molmo3, Cohere Transcribe 2.0 y Sirocco-ASR-v1, entre otros.
- **Rendimiento:** muestreo top-k y top-p más rápido en GPU NVIDIA y procesamiento de imágenes más rápido en Gemma 4.
- **Errores de la API:** una solicitud con una URL multimedia inaccesible ahora devuelve HTTP 422, y un top_k fuera de rango devuelve HTTP 400.
- **H100 y H200:** con una caché KV en FP8, la primera solicitud que reutiliza un prompt en caché puede ser lenta mientras vLLM compila un kernel.
- **Configuraciones personalizadas:** algunas opciones ahora impiden que vLLM arranque. Antes de actualizar, use Set Model para quitar --linear-backend exllama, --video-pruning-rate si el modelo no admite el método de poda seleccionado (incluidos los modelos de solo texto), --enable-eplb combinado con LoRA y un valor positivo de --prefix-cache-retention-interval en modelos Mamba e híbridos con Mamba. Si vLLM no se inicia tras la actualización, corrija los argumentos guardados con Set Model.

[Notas completas de la versión](https://github.com/vllm-project/vllm/releases/tag/v0.36.0)`,
    de_DE: `Aktualisiert vLLM auf **0.36.0**.

- **Neue Modelle** für benutzerdefinierte Konfigurationen: unter anderem Qwen4 MoE, Molmo3, Cohere Transcribe 2.0 und Sirocco-ASR-v1.
- **Leistung:** schnelleres Top-k- und Top-p-Sampling auf NVIDIA-GPUs und schnellere Bildverarbeitung in Gemma 4.
- **API-Fehler:** Eine Anfrage mit einer nicht erreichbaren Medien-URL liefert jetzt HTTP 422, ein top_k außerhalb des gültigen Bereichs HTTP 400.
- **H100 und H200:** Mit einem FP8-KV-Cache kann die erste Anfrage, die einen zwischengespeicherten Prompt wiederverwendet, langsam sein, während vLLM einen Kernel kompiliert.
- **Benutzerdefinierte Konfigurationen:** Einige Optionen verhindern jetzt den Start von vLLM. Entferne vor dem Update mit Set Model --linear-backend exllama, --video-pruning-rate bei Modellen, die die gewählte Pruning-Methode nicht unterstützen (auch bei reinen Textmodellen), --enable-eplb in Kombination mit LoRA sowie einen positiven Wert für --prefix-cache-retention-interval bei Mamba- und hybriden Mamba-Modellen. Wenn vLLM nach dem Update nicht startet, korrigiere die gespeicherten Argumente mit Set Model.

[Vollständige Upstream-Versionshinweise](https://github.com/vllm-project/vllm/releases/tag/v0.36.0)`,
    pl_PL: `Aktualizuje vLLM do **0.36.0**.

- **Nowe modele** dla własnych konfiguracji: między innymi Qwen4 MoE, Molmo3, Cohere Transcribe 2.0 i Sirocco-ASR-v1.
- **Wydajność:** szybsze próbkowanie top-k i top-p na kartach NVIDIA oraz szybsze przetwarzanie obrazów w Gemma 4.
- **Błędy API:** żądanie z nieosiągalnym adresem URL multimediów zwraca teraz HTTP 422, a top_k spoza zakresu zwraca HTTP 400.
- **H100 i H200:** przy pamięci podręcznej KV w formacie FP8 pierwsze żądanie, które ponownie używa zapisanego promptu, może trwać dłużej, gdy vLLM kompiluje kernel.
- **Własne konfiguracje:** niektóre opcje uniemożliwiają teraz uruchomienie vLLM. Przed aktualizacją usuń w Set Model: --linear-backend exllama, --video-pruning-rate w modelach, które nie obsługują wybranej metody przycinania wideo (w tym w modelach wyłącznie tekstowych), --enable-eplb w połączeniu z LoRA oraz dodatnią wartość --prefix-cache-retention-interval w modelach Mamba i hybrydowych modelach Mamba. Jeśli vLLM nie uruchomi się po aktualizacji, popraw zapisane argumenty za pomocą akcji Set Model.

[Pełne informacje o wydaniu](https://github.com/vllm-project/vllm/releases/tag/v0.36.0)`,
    fr_FR: `Met à jour vLLM vers **0.36.0**.

- **Nouveaux modèles** pour les configurations personnalisées : Qwen4 MoE, Molmo3, Cohere Transcribe 2.0 et Sirocco-ASR-v1, entre autres.
- **Performances :** échantillonnage top-k et top-p plus rapide sur les GPU NVIDIA, et traitement des images plus rapide dans Gemma 4.
- **Erreurs de l’API :** une requête contenant une URL de média inaccessible renvoie désormais HTTP 422, et un top_k hors limites renvoie HTTP 400.
- **H100 et H200 :** avec un cache KV en FP8, la première requête qui réutilise un prompt en cache peut être lente pendant que vLLM compile un noyau.
- **Configurations personnalisées :** certaines options empêchent désormais vLLM de démarrer. Avant la mise à jour, utilisez Set Model pour retirer --linear-backend exllama, --video-pruning-rate si le modèle ne prend pas en charge la méthode d’élagage sélectionnée (y compris les modèles uniquement textuels), --enable-eplb combiné à LoRA et une valeur positive de --prefix-cache-retention-interval sur les modèles Mamba et hybrides Mamba. Si vLLM ne démarre pas après la mise à jour, corrigez les arguments enregistrés avec Set Model.

[Notes de version complètes](https://github.com/vllm-project/vllm/releases/tag/v0.36.0)`,
  },
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})
