let arrow = document.querySelectorAll(".arrow");
for (var i = 0; i < arrow.length; i++) {
  arrow[i].addEventListener("click", (e)=>{
 let arrowParent = e.target.parentElement.parentElement;
 arrowParent.classList.toggle("showMenu");
  });
}

let sidebar = document.querySelector(".sidebar");
let sidebarBtn = document.querySelector(".bx-menu");
console.log(sidebarBtn);
sidebarBtn.addEventListener("click", ()=>{
  sidebar.classList.toggle("close");
});

$(document).ready(function() {
  $('.nav-links a').click(function(event) {
      event.preventDefault();
      var pageUrl = $(this).attr('href');
      $('#dynamic-content').load(pageUrl);

      // Cerrar la barra lateral si está abierta
      if (!$('.sidebar').hasClass('close')) {
          $('.sidebar').addClass('close');
          $('#dynamic-content').css('margin-left', '78px'); // Ajustar el contenido dinámico
      }
  });
});

$(document).ready(function() {
  if ($('.sidebar').hasClass('close')) {
      $('#dynamic-content').css('margin-left', '78px'); // Ancho de la barra lateral cerrada
  } else {
      $('#dynamic-content').css('margin-left', '260px'); // Ancho de la barra lateral abierta
  }

  // Resto del código...
});