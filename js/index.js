window.onscroll = function() {headerfixed()};
let header = document.getElementById("headerfixed");
let sticky = header.offsetTop;
headerfixed = ()=>{
    if (window.scrollY > 100) {
        header.classList.remove("ani");
        header.classList.add("sticky");
    } else {
        header.classList.add("ani");
    }
    if (window.scrollY == 0) {
        header.classList.remove("sticky");
    }
}
searchshow = ()=>{
    let searchsh = document.getElementById("searchsh");
    if (searchsh.style.opacity == 0) {
        document.getElementById("spansearch").classList.remove("fa-search");
        document.getElementById("spansearch").classList.add("fa-times");
        searchsh.style.opacity = 1;
        searchsh.style.transform = "scale(1, 1)";
        searchsh.style.visibility = "visible";
    } else {
        document.getElementById("spansearch").classList.remove("fa-times");
        document.getElementById("spansearch").classList.add("fa-search");
        searchsh.style.opacity = 0;
        searchsh.style.transform = "scale(0, 0)";
        searchsh.style.visibility = "visible !important";
    }
}
cartshow = ()=>{
    let cartsh = document.getElementById("cartsh");
    if (cartsh.style.opacity == 0) {
        cartsh.style.opacity = 1;
        cartsh.style.transform = "scale(1, 1)";
        cartsh.style.visibility = "visible";
    } else {
        cartsh.style.opacity = 0;
        cartsh.style.transform = "scale(0, 0)";
        cartsh.style.visibility = "visible !important";
    }
}
accountshow = ()=>{
    
}
product = (name) => {
    let the_products_arrival = document.getElementById("the_products_arrival");
    let the_products_best = document.getElementById("the_products_best");
    let the_products_special = document.getElementById("the_products_special");
    let the_products_other = document.getElementById("the_products_other");
    the_products_arrival.style.display = 'flex';
    the_products_best.style.display = 'flex';
    the_products_special.style.display = 'flex';
    the_products_other.style.display = 'flex';
    if (name == 'New') {
        the_products_arrival.style.display = 'flex';
        the_products_arrival.classList.add("the_products_arrival");
        the_products_best.classList.remove("the_products_arrival");
        the_products_special.classList.remove("the_products_arrival");
        the_products_other.classList.remove("the_products_arrival");
        // the_products_best.style.opacity = 0;
        // the_products_best.style.transform = "scale(0, 0)";
        // the_products_best.style.visibility = "visible !important";
        // the_products_best.style.display = 'none';
        
        // // the_products_special.style.opacity = 0;
        // the_products_special.style.transform = "scale(0, 0)";
        // the_products_special.style.visibility = "visible !important";
        // the_products_special.style.display = 'none';

        // // the_products_other.style.opacity = 0;
        // the_products_other.style.transform = "scale(0, 0)";
        // the_products_other.style.visibility = "visible !important";
        // the_products_other.style.display = 'none';

        // // the_products_arrival.style.opacity = 1;
        // the_products_arrival.style.transform = "scale(1, 1)";
        // the_products_arrival.style.visibility = "visible";
        // the_products_arrival.style.display = 'flex';
    } else {
        if (name == 'best') {
            the_products_arrival.style.display = 'none';
            the_products_best.style.display = 'flex';
            // the_products_arrival.classList.remove("the_products_arrival");
            the_products_best.classList.add("the_products_arrival");
            the_products_special.classList.remove("the_products_arrival");
            the_products_other.classList.remove("the_products_arrival");
            // // the_products_best.style.opacity = 1;
            // the_products_best.style.transform = "scale(1, 1)";
            // the_products_best.style.visibility = "visible";
            // the_products_best.style.display = 'flex';
            
            // // the_products_special.style.opacity = 0;
            // the_products_special.style.transform = "scale(0, 0)";
            // the_products_special.style.visibility = "visible !important";
            // the_products_special.style.display = 'none';

            // // the_products_other.style.opacity = 0;
            // the_products_other.style.transform = "scale(0, 0)";
            // the_products_other.style.visibility = "visible !important";
            // the_products_other.style.display = 'none';

            // // the_products_arrival.style.opacity = 0;
            // the_products_arrival.style.transform = "scale(0, 0)";
            // the_products_arrival.style.visibility = "visible !important";
            // the_products_arrival.style.display = 'none';
        } else {
            if (name == 'special') {
                the_products_arrival.style.display = 'none';
                the_products_best.style.display = 'none';
                the_products_special.style.display = 'flex';
                // the_products_arrival.classList.remove("the_products_arrival");
                the_products_best.classList.remove("the_products_arrival");
                the_products_special.classList.add("the_products_arrival");
                the_products_other.classList.remove("the_products_arrival");
                // // the_products_best.style.opacity = 0;
                // the_products_best.style.transform = "scale(0, 0)";
                // the_products_best.style.visibility = "visible !important";
                // the_products_best.style.display = 'none';
                
                // // the_products_special.style.opacity = 1;
                // the_products_special.style.transform = "scale(1, 1)";
                // the_products_special.style.visibility = "visible";
                // the_products_special.style.display = 'flex';

                // // the_products_other.style.opacity = 0;
                // the_products_other.style.transform = "scale(0, 0)";
                // the_products_other.style.visibility = "visible !important";
                // the_products_other.style.display = 'none';

                // // the_products_arrival.style.opacity = 0;
                // the_products_arrival.style.transform = "scale(0, 0)";
                // the_products_arrival.style.visibility = "visible !important";
                // the_products_arrival.style.display = 'none';
            } else {
                if (name == 'others') {
                    the_products_arrival.style.display = 'none';
                    the_products_best.style.display = 'none';
                    the_products_special.style.display = 'none';
                    the_products_other.style.display = 'flex';
                    // the_products_arrival.classList.remove("the_products_arrival");
                    the_products_best.classList.remove("the_products_arrival");
                    the_products_special.classList.remove("the_products_arrival");
                    the_products_other.classList.add("the_products_arrival");
                    // // the_products_best.style.opacity = 0;
                    // the_products_best.style.transform = "scale(0, 0)";
                    // the_products_best.style.visibility = "visible !important";
                    // the_products_best.style.display = 'none';
                    
                    // // the_products_special.style.opacity = 0;
                    // the_products_special.style.transform = "scale(0, 0)";
                    // the_products_special.style.visibility = "visible !important";
                    // the_products_special.style.display = 'none';

                    // // the_products_other.style.opacity = 1;
                    // the_products_other.style.transform = "scale(1, 1)";
                    // the_products_other.style.visibility = "visible";
                    // the_products_other.style.display = 'flex';

                    // // the_products_arrival.style.opacity = 0;
                    // the_products_arrival.style.transform = "scale(0, 0)";
                    // the_products_arrival.style.visibility = "visible !important";
                    // the_products_arrival.style.display = 'none';
                }
            }
        }
    }
}
// var slideIndex = 1;
// showSlides(slideIndex);
// function plusSlides(n) {
//   showSlides(slideIndex += n);
// }
// function currentSlide(n) {
//   showSlides(slideIndex = n);
// }

// function showSlides(n) {
//   var i;
//   var slides = document.getElementsByClassName("mySlides");
//   var dots = document.getElementsByClassName("dot");
//   if (n > slides.length) {slideIndex = 1}
//   if (n < 1) {slideIndex = slides.length}
//   for (i = 0; i < slides.length; i++) {
//       slides[i].style.display = "none";
//   }
//   for (i = 0; i < dots.length; i++) {
//       dots[i].className = dots[i].className.replace(" active", "");
//   }
//   slides[slideIndex-1].style.display = "flex";
//   dots[slideIndex-1].className += " active";
  
// }
var slideIndex = 0;
showSlides();

function showSlides() {
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("dot");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "flex";
  dots[slideIndex-1].className += " active";
  setTimeout(showSlides, 2000);
}
let fst = document.getElementsByClassName("animation1");
animation_text = (name) => {
    if (name == 'story_text') {
        document.getElementById("story_text").children[0].classList.add("animationall");
    } else {
        if (name == 'popProduct') {
            document.getElementById("popular_product").children[0].classList.add("animationall2");
        } else {
            if (name == 'about') {
                document.getElementById("about").children[0].children[0].classList.add("animationall");
            } else {
                if (name == 'blog') {
                    document.getElementById("blog").children[0].classList.add("animationall");
                }
            }
        }
    }
}
animation_out = (name) => {
    if (name == 'story_text') {
        document.getElementById("story_text").children[0].classList.remove("animationall");
    } else {
        if (name == 'popProduct') {
            document.getElementById("popular_product").children[0].classList.remove("animationall2");
        } else {
            if (name == 'about') {
                document.getElementById("about").children[0].children[0].classList.remove("animationall");
            } else {
                if (name == 'blog') {
                    document.getElementById("blog").children[0].classList.remove("animationall");
                }
            }
        }
    }
}
/* heading_product = () => {
    document.getElementById("animation2").classList.add("animationall2");
}
heading_product_out = () => {
    document.getElementById("animation2").classList.remove("animationall2");
} */
