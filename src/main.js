import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="flex bg-[#000000] justify-around items-center w-full">
    <div class="flex items-center gap-7 p-4">
      <p class="text-white text-sm font-bold">Ստեղծել Ձեր խանութը</p>
      <p class="text-white text-sm ">Նույնականացում</p>
      <p class="text-white text-sm">List Առաքում</p>
      <div class="flex items-center gap-2">
        <p class="text-white text-sm">List Գովազդ</p>
        <span class="text-white bg-[#eb4034] text-xs font-medium rounded-md px-2 py-1">Նոր</span>
      </div>
    </div>
    <div class="flex items-center gap-7 bg-[#000000] p-4">
      <p class="text-white text-sm ">Տեղեկանք</p>
      <p class="text-white text-sm ">Հետադարձ կապ</p>
      <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Flag_of_Armenia.svg/1280px-Flag_of_Armenia.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" alt="Armenia Flag" class="w-8 h-5 ml-50 rounded-xs">
    </div>
  </div>
`
