let windows = document.querySelectorAll('.main > div')
windows.forEach( el => {
 const height = el.clientHeight //Saving W and H of hovered element
 const width = el.clientWidth
 el.addEventListener('mousemove', function(event){
  const mouseX = event.layerX //saving pos of mouse on hovered element
    const mouseY = event.layerY
    const yRotation = 25 * ((mouseX - width / 2) / width) //calculating rotations for two axis. 45 is how hard el would rotate
    const xRotation = -25 * ((mouseY - height / 2) / height)
    el.style.transform = `perspective(500px) scale(1.3) rotateX(${xRotation}deg) rotateY(${yRotation}deg)`
    el.style.zIndex = "10"
 })
 el.addEventListener('mouseout', function() { // Returning to default size on mouseout
  el.style.transform = 'perspective(500px) scale(1) rotateX(0) rotateY(0)'
  el.style.zIndex = "0"
 })
})