import { header } from './header.js'
import { nuynakanacmanInputner } from './nuynakanacmanInputner.js'
import { buttons } from './buttons.js'
import { footer } from './footer.js'
import logoImg from '../list.png'

export function nuynakanacum() {
  return `
    ${header()}
    <img src="${logoImg}" class="w-35 h-20 ml-10 ">
    ${nuynakanacmanInputner()}
    ${buttons()}
    ${footer()}
  `
}
