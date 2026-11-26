let clicks = 0;
document.querySelector('#check').onclick = () => {
  document.querySelector('#result').textContent = `JavaScript працює: ${++clicks}`;
};
