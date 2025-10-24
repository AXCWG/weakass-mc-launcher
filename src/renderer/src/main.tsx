import './assets/main.css'
import { render } from 'solid-js/web'
import App from './App'
document.title = "Weakass Minecraft Launcher"
render(() => <App />, document.getElementById('root') as HTMLElement)
