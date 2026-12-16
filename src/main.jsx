import { createRoot } from 'react-dom/client'
import Page from './Page.jsx'
import Scene from './Scene.jsx'
import './site.css'

// No <StrictMode>: its dev-only double mount leaves the first R3F canvas blank.
createRoot(document.getElementById('root')).render(
  <Page Scene={Scene} look="bp"
    fontSpecs={['700 expanded 92px "Archivo"', '800 expanded 330px "Archivo"', '400 17px "Archivo"']}
    fontHref="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..800&display=swap" />
)
