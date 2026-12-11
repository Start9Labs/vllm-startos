import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.35.0:1',
  releaseNotes: {
    en_US: `Backing up to an existing target now deletes any model files left there by older backups. This does not remove models from vLLM. Use a different target for new backups if you need to keep those copies.

If you call Set Model via the CLI or API, send \`null\` for empty environment values.`,
    es_ES: `Al hacer una copia de seguridad en un destino existente, ahora se eliminan los archivos de modelos que queden de copias anteriores. Esto no elimina los modelos de vLLM. Use otro destino para las nuevas copias si necesita conservar esos archivos.

Si llama a «Establecer modelo» mediante la CLI o la API, envíe \`null\` para los valores vacíos de las variables de entorno.`,
    de_DE: `Beim Sichern auf ein bestehendes Sicherungsziel werden nun Modelldateien aus älteren Sicherungen gelöscht, die dort noch vorhanden sind. Die Modelle in vLLM bleiben erhalten. Verwenden Sie für neue Sicherungen ein anderes Ziel, wenn Sie diese Kopien behalten möchten.

Beim Aufruf von „Modell festlegen“ über die CLI oder API muss für leere Umgebungsvariablen \`null\` übergeben werden.`,
    pl_PL: `Utworzenie kopii zapasowej w istniejącej lokalizacji usuwa teraz pliki modeli pozostałe po wcześniejszych kopiach. Nie usuwa to modeli z usługi vLLM. Jeśli chcesz zachować te pliki, zapisuj nowe kopie zapasowe w innej lokalizacji.

Wywołując akcję „Ustaw model” przez CLI lub API, przekaż \`null\` dla pustych wartości zmiennych środowiskowych.`,
    fr_FR: `Une sauvegarde vers une destination existante supprime désormais les fichiers de modèles restés dans d’anciennes sauvegardes. Les modèles dans vLLM ne sont pas supprimés. Utilisez une autre destination pour les nouvelles sauvegardes si vous devez conserver ces fichiers.

Si vous appelez « Définir le modèle » via la CLI ou l’API, envoyez \`null\` pour les valeurs vides des variables d’environnement.`,
  },
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})
