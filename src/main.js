import './style.css'
import { header } from './header.js'
import { footer } from './footer.js'

document.querySelector('#app').innerHTML = `
  ${header()}
  
${footer()}
`