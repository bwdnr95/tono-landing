;(() => {
  function openMeasure() {
    document.getElementById('measures90').open = true
  }
  document.querySelector('a[href="#measures90"]').addEventListener('click', openMeasure)
  if (location.hash === '#measures90') openMeasure()
})()
