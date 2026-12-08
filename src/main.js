import './style.css'
import { header } from './header.js'
import { footer } from './footer.js'
import logoImg from '../list.png'

document.querySelector('#app').innerHTML = `
  ${header()}
  <div class="flex justify-around items-center">
    <img src="${logoImg}" alt="List.am">
    <div class="flex items-center gap-4">
    <img src="https://static.vecteezy.com/system/resources/previews/007/371/939/non_2x/bag-icon-shopping-bag-icon-bag-logo-bag-illustration-free-vector.jpg" alt="Bag Icon" class="w-15 h-14">
    <button class="text-[#0586f0] border border-[#0586f0] font-bold p-2 rounded-full w-[100px] hover:bg-[#c6e1f7]">Մուտք</button>
    <button class="text-white bg-[#008dff] font-bold p-2 rounded-full  hover:bg-[#53b1fc]">Տեղադրել հայտարարություն</button>
  </div>
  </div>
  ${footer()}
`
