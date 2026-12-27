export function renderCounter(initial: number) {
  if (!Number.isSafeInteger(initial)) throw Error('invalid initial count');
  return `<button>Increment</button><output role="status">${initial}</output><script>document.querySelector("button").onclick=()=>{const o=document.querySelector("output");o.textContent=String(Number(o.textContent)+1)}</script>`;
}
