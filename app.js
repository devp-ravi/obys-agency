
//Animations and Effects for the Obys Agency Website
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
    // y:-100,
    duration: 0.5,

    opacity: 0,     
    delay: 1,
})
tl.from("#nav1", {
    opacity: 0,
    x: -100,
    stagger: 0.2,
})
tl.from("#nav2 ", {
    opacity: 0,
    x: 100,
    stagger: 0.2,
})
tl.from(".hero1", {
    opacity: 0,
    y: 100,
    stagger: 0.2,

    onComplete: () => {
        // ✅ Call functions AFTER nav appears
        magnetEffect();
        cursorEffects();
    }
})




}
// Cursor Animation
document.addEventListener("mousemove", (movv) => {
   gsap.to("#crsr", {
       left:movv.x,
       top:movv.y
   });
})

// Cursor Size Change on Nav Hover
function cursorEffects() {
    const navItems = document.querySelectorAll("#nav2 h6");
    const cursor = document.querySelector("#crsr");
    
    navItems.forEach(item => {
        item.addEventListener("mouseenter", () => {
            gsap.to(cursor, {
                width: "5vw",
                height: "5vw",
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        item.addEventListener("mouseleave", () => {
            gsap.to(cursor, {
                width: "3vw", 
                height: "3vw",
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });
}
   


// Magnet Effect
 function magnetEffect(){
 Shery.makeMagnet("#nav2 h6" /* Element to target.*/, {
  //Parameters are optional.
  ease: "cubic-bezier(0.23, 1, 0.320, 1)",
  duration: 1,
});

 }




 loaderAnimation();
