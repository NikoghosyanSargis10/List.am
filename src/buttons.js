import { logos } from "./data.js"

export function buttons() {
  return `
    <div class="w-96 mx-auto text-center mt-6 mb-10">
      <span class="bg-green-100 text-green-700 text-xs p-2 rounded-full">
        ✓ Հաստատված օգտատեր
      </span>

      <p class="text-sm font-bold mt-4 mb-3">Առանձնացրեք imID նշանով</p>

      <button class="w-full bg-black text-white font-bold p-3 rounded">    Մուտք imID-ով</button>

      <p class="text-sm text-gray-500 my-4">կամ</p>

      <div class="flex justify-center gap-4">
        <img src="${logos[0]}" class="w-10 h-10">
        <img src="${logos[1]}" class="w-10 h-10">
        <img src="${logos[2]}" class="w-10 h-10">
        <img src="${logos[3]}" class="w-10 h-10">
        <img src="${logos[4]}" class="w-10 h-10">
      </div>

      <p class="text-sm font-bold mt-6 mb-3">Դեռ գրանցված չե՞ք</p>

      <button class="w-full bg-blue-50 text-blue-600 font-bold p-3 rounded">
        Գրանցում
      </button>
    </div>
  `
}
