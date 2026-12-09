import './style.css'
import { header } from './header.js'
import { footer } from './footer.js'
import { nuynakanacum } from './nuynakanacum.js'
import logoImg from '../list.png'
import img from '../img.png'

const app = document.querySelector('#app')

if (window.location.pathname.endsWith('nuynakanacum.js')) {
  app.innerHTML = nuynakanacum()
} else {
  app.innerHTML = `
    ${header()}
    <div class="flex justify-around items-center">
      <img src="${logoImg}" alt="List.am">
      <div class="flex items-center gap-4">
        <img class="w-15 h-15" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKUAAACUCAMAAADF0xngAAAAY1BMVEX///8aGhoAAAD19fUNDQ1kZGQSEhIoKCjs7OxSUlIYGBgEBARubm7IyMgWFhalpaWrq6shISF/f3/V1dW1tbWZmZlKSkpFRUXj4+NaWlrAwMAuLi6SkpKLi4s/Pz+fn583Nzf5f0slAAACT0lEQVR4nO3b23ajIBiGYf1Ba4iKikbNZjr3f5WDaFbTqG2cYYGd9T1HacjBuwhQswsCAAAAAAAAAAAAAID/EkuShPmO+Fomb2l/6NNKKt8pa1h9KImOnPMjUXko9jij7Hwhnod3OafLeXedrOI8/IzzameZyYnGeRT6+eZcjPNJp8R32CMdabpiojZKo5YoNn/vK7M3kYL4VXWMsU5dczLzSb3vtA9XE8nL28N9t9KsU7p6q3qiymFNxmH26d5zODzrebmXk7Mis1Wec5TZUFR5aZpRwzEpeD0bqIe9nvN9TGYzTCWl87ORpWak8dA0V+r1J+JsYSSL9WTGpfOiJcOE8XZxqB32OTnuWaRofY+YfTXbVj7UpmS+d74bc6swJUvLUi9MM1Y4LlqCyn+mssltrGTZAjlVTg92vo2iML8zFxVZ1/J8ToyVp3EsjNxGNiTuwqnyVyxmxrEiuI85/j8UPb18MJXhMl3ZTmPc7WT+oMqcjKnyQgumyt/6Zu6nMi/fpZRFOu3xQs4U1bTHaynfh0tlD5Xxm7n51XmpHs7Lt9hTpbmkfPFUZ6hcgUp7flzlsI8FdYsP64Z3OMZrdc+VQa+P7LUX3ZUeG9+E8V0ZZM36JZlqprXgvfIlqFyDSntQaQ8q7UGlPai0B5X2oNIeVNqDSntQaQ8q7UGlPai0B5X2oNIeVNozVibsdYmnShGmW+jH+/l8/LjFDj7Ff5HrSvqrSnJbeTbfnt/qSGenlYGMDttF0m3k+KuOrXb2JXsAAAAAAAAAAAAAgK3+AJpLKyuP6NwyAAAAAElFTkSuQmCC" alt="Bag Icon">
        <a href="nuynakanacum.js" class="text-[#0586f0] border border-[#0586f0] font-bold p-2 rounded-full w-[100px] text-center hover:bg-[#c6e1f7]">Մուտք</a>
        <button class="text-white bg-[#008dff] font-bold p-2 rounded-full hover:bg-[#53b1fc]">Տեղադրել հայտարարություն</button>
      </div>
    </div>
    <div class="flex justify-around items-center mt-6 mb-6 ml-30">
        <button class="text-[#008dff] bg-[#cfe9ff] font-bold p-5 rounded-xl ">Բաժիններ</button>
        <input type="text" placeholder="Որոնել" class="bg-[#f0f0f0] w-[796px]  rounded-xl p-3 mb-3 mr-25  ">
      </div>
      <div class="flex justify-around items-center mt-6 mb-6 ml-30">
      <img class="w-300 h-40 mr-10" src="${img}" alt="List.am">
      </div>
    
    ${footer()}
  `
}
