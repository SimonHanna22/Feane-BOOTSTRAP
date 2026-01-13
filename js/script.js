
    document.addEventListener("DOMContentLoaded", function() {
        const navbar = document.querySelector('.transparent-fixed-navbar');
        const scrollThreshold = 50; 

        window.addEventListener('scroll', function() {
            if (window.scrollY > scrollThreshold) {
                navbar.classList.add('scrolled-navbar');
            } else {
                navbar.classList.remove('scrolled-navbar');
            }
        });
    });


var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl)
})

const copyBtn      = document.getElementById('copyBtn');
const textToCopy   = document.getElementById('textToCopy'); 
const copiedLabel  = document.getElementById('copiedLabel');

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("copyBtn").onclick = function() {
        navigator.clipboard.writeText(document.getElementById("textToCopy").value)
            .finally(() => {
                const label = document.getElementById("copiedLabel");
                label.classList.remove("d-none");
                setTimeout(() => label.classList.add("d-none"), 2000);

                

                new bootstrap.Modal(document.getElementById("myModall")).show();

                
                const modalElement = document.getElementById('myModall');
modalElement.addEventListener('hidden.bs.modal', function () {
    document.querySelectorAll('.modal-backdrop').forEach(e => e.remove());
    document.body.classList.remove('modal-open');
    document.body.style.removeProperty('overflow');
    document.body.style.removeProperty('padding-right');
});
            });
    };
});


