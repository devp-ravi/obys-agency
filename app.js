function loaderAnimation(){
    

let line1_part1h5 = document.querySelector("#line1-part1 h5");
let grow = 0;
setInterval(() => {
    if (grow < 100) {
        line1_part1h5.innerHTML = grow++;
    } else {
        line1_part1h5.innerHTML = grow;
    }
}, 20);

let tl = gsap.timeline()
tl.from("#loader .line h1", {
   
    y: 150,
   
    stagger:.2,
    duration: 0.6,
    delay: 0.5,
})
tl.from("#loader .line h2", {
   y: 150,
   stagger:.2,
})
tl.to("#loader", {
    opacity: 0,     
    delay: 1,
})

}
loaderAnimation();
