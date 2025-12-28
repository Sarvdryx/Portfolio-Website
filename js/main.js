/*=============== Mixitup Filter ===============*/
var mixerProjects = mixitup('.project__container', {
    selectors:{
        target: '.project__item'
    },
    animation: {
        duration: 300
    }
});

/* Active Work */
const linkWork = document.querySelectorAll('.category__btn');

function activeWork(){
    linkWork.forEach((a) => a.classList.remove('active-work'));
    this.classList.add('active-work');
}

linkWork.forEach((a) => a.addEventListener('click', activeWork));

/*=============== Navigation Bar ===============*/
const linkNav = document.querySelectorAll('.nav__link');

function activeNav(){
    linkNav.forEach((a) => a.classList.remove('active-link'));
    this.classList.add('active-link');
}

linkNav.forEach((a) => a.addEventListener('click', activeNav));


const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset; 

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight; 
        const sectionTop = current.offsetTop - 50;  
        const sectionId = current.getAttribute('id');
        
        const navItem = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navItem.classList.add('active-link');
        } else {
            navItem.classList.remove('active-link');
        }
    });
}

window.addEventListener('scroll', scrollActive);

/*=============== Testimonials Swiper ===============*/
var testiSwiper = new Swiper('.testimonial__container',{
    loop: true,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    pagination: {
        el: '.swiper-pagination',
    },
    mousewheel: true,
    keyboard: true,
});