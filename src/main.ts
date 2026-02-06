import { Contents } from './contents'
import './style.css'


new Contents({
  el: document.body,
  canvas: Array.from(document.querySelectorAll('.js-canvas')) as HTMLElement[],
  transparent: true,
})