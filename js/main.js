let navBar = document.querySelector('.navigation-wrap');
window.onscroll = function() {
    if (document.documentElement.scrollTop > 20) {
        navBar.classList.add("scroll-on");
    } else {
        navBar.classList.remove("scroll-on");
    }
}


let navBar1= document.querySelectorAll("nav-link")
let navCollapse =document.querySelector("nav-collapse.collapse")
navBar1.forEach(function(a){
    a.addEventListener("clik",function(){
        navCollapse.classList.remove("show");
        
    })
})


// =================
// counter design
// =============== 

document.addEventListener("DOMContentLoaded", () => {
    function counter(id, start, end, duration){
        let obj = document.getElementById(id),
        current = start,
        range = end - start,
        increment = end > start ? 1 : -1 ,
        step = Math.abs(Math.floor(duration  / range)),
        timer = setInterval(() => {
            current += increment;
            obj.textContent = current;
            if (current == end) {
                clearInterval(timer);
            }

        },step);


    };
    counter("count1" , 0, 3493, 2253);
    counter("count2" , 0, 3393, 5000);
    counter("count3" , 0, 2234, 2253);
    counter("count4" , 0, 7890, 2425);
    
});

document.addEventListener("DOMContentLoaded", function() {
    let navLinks1 = document.querySelectorAll("#navbarText .nav-link");
    let navLinks2 = document.querySelectorAll("#navbarText2 .nav-link");
    let navCollapse1 = document.querySelector("#navbarText");
    let navCollapse2 = document.querySelector("#navbarText2");

    function closeNavCollapse(navCollapse) {
        if (navCollapse.classList.contains("show")) {
            navCollapse.classList.remove("show");
        }
    }

    navLinks1.forEach(function(link) {
        link.addEventListener("click", function() {
            closeNavCollapse(navCollapse1);
        });
    });

    navLinks2.forEach(function(link) {
        link.addEventListener("click", function() {
            closeNavCollapse(navCollapse2);
        });
    });
});
