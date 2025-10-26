# Installation

Copier le fichier AudioContext.jsx dans le dossier /app/\_contexts de votre projet.
La composante **AudioProvider** doit être insérée judicieusement dans l'application à l'intérieur du body et autour de children (dans layout.jsx).

```
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AudioProvider>
        {children}
        </AudioProvider>
      </body>
    </html>
  );
}
```

## useAudio

Ce hook est utilisé pour les contrôles de base de l'API Html5 Audio. C'est à l'aide de celui-ci que l'on déclare l'url du fichier audio à jouer, qu'on lance la lecture, qu'on peut mettre la lecture en pause... On l'utilise donc dans une composante client.

    const {changeSource, isReady, play, pause, stop, isPaused, togglePause, duration, volume, changeVolume} = useAudio();

### Propriétés et méthodes du hook useAudio

- **changeSource(url, autoplay = true)**: Permet de faire jouer un fichier audio à partir d'un _url_. Si _autoplay_ est true (par défaut), la lecture sera lancée dès que le fichier sera suffisament chargé. C'est cette méthode qu'on doit appeler à nouveau si on désire faire jouer une chanson différente.
- **isReady**: Booléen indiquant si le fichier audio a été suffisament chargé pour le faire jouer. Tant que sa valeur est false, il ne sera pas possible d'utiliser les autres fonctionnalités du lecteur.
- **play()**: Permet de faire jouer le fichier audio s'il est suffisament chargé (_voir isReady_). C'est aussi la fonction à appeler pour continuer la lecture après avoir fait pause précédemment.
- **pause()**: Permet de mettre la lecture d'un fichier audio en pause. Pause ne réinitialisera pas la progression de la chanson.
- **stop()**: Interrompt la lecture de la chanson en remettant la progression de la chanson à 0.
- **isPaused**: Booléen indiquant si la lecture a été interrompue (par _pause_ ou _stop_). Il ne faut pas tenir compte de cette valeur si un fichier audio n'est pas encore chargé (voir _isReady_).
- **togglePause()**: Permet d'alterner entre _play_ et _pause_ sans vérifier l'état de _isPaused_.
- **duration**: Indique la durée en secondes de la chanson courante.
- **volume**: Valeur décimale entre 0 et 1 (a un effet sur l'intensité des valeurs utilisées pour visualiser la lecture audio, voir _animations rythmiques_ du devis).
- **changeVolume(valeur)**: Change le volume de la lecture audio. La _valeur_ passée en paramètre doit être une valeur décimale en 0 et 1.

useAudio peut être utilisé à plusieurs endroit à travers l'application pour contrôler la lecture de la même chanson. L'utilisation de la fonction _changeSource_ changera la chanson pour toutes les composantes utilisant useAudio dans le même Provider.

Un paramètre booléen peut être passé à useAudio ( `const {play} = useAudio(true)` ) afin de faire en sorte que la lecture du fichier audio soit automatiquement interrompue si on quitte la composante qui a appelé useAudio.

## Support

S'il s'avérait que certaines fonctionnalités sont erronées ou inefficace ou que d'autres fonctions / propriétés soient nécessaires, n'hésitez pas à m'en faire part. De nouvelles versions pourraient être déployées au besoin.
