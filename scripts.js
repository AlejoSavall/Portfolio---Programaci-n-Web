// -----------------Boton para subir-----------------

const btnArriba = document.getElementById("btnArriba");

btnArriba.addEventListener("click", (event) => {
  event.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

window.onscroll = () =>{
  add_btnArriba()
}

const add_btnArriba = () =>{
  if (window.scrollY < 50) {
    btnArriba.classList.remove("btnArriba-On")
  }else{
    btnArriba.classList.add("btnArriba-On")
  }
}

const clickInicio = document.getElementById("clickInicio");

clickInicio.addEventListener("click", (event) => {
  event.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ---------------------------------------------------

// -----------------Fecha en el footer-----------------

document.addEventListener('DOMContentLoaded', function() {
  const fechaActual = new Date();
  const fechaSimple = `Fecha actual: ${fechaActual.getDate()}/${fechaActual.getMonth() + 1}/${fechaActual.getFullYear()}`;
  document.getElementById('fecha').textContent = fechaSimple;
});

// ---------------------------------------------------

// -----------------Mostrar/ocultar proyectos-----------------

document.querySelectorAll('.mostrar-ocultar').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = document.getElementById(btn.dataset.target);
    const isHidden = panel.hasAttribute('hidden');
    if (isHidden) {
      panel.removeAttribute('hidden');
      btn.setAttribute('aria-expanded', 'true');
    } else {
      panel.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
});

document.querySelectorAll('.mostrar-ocultar').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = document.getElementById(btn.dataset.target);
    panel.classList.toggle('abierto');
    panel.classList.toggle('cerrado');
  });
});

window.matchMedia('(prefers-reduced-motion: reduce)').matches


// ---------------------------------------------------

// -----------------Validacion Formulario-----------------

const $enviar = document.getElementById("enviar"),
$nombre = document.getElementById("nom"),
$gmail= document.getElementById("gm"),
$mensaje= document.getElementById("msj")

function validacionForm(){

  const expresionEmail=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const expresionNom=/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s'-]+$/;
  const expresionMensaje=/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü0-9\s.,;:!¡¿?"'()\-_/&@#%*$\[\]{}]+$/;

  if ($nombre.value === ""){
    alert("No dejar el campo nombre vacio");
    return false;
  }
  if ($gmail.value === ""){
    alert("No dejar el campo email vacio");
    return false;
  }
  if ($mensaje.value === ""){
    alert("No dejar el campo mensaje vacio");
    return false;
  }

// ---------------------------------------------------

  if (!expresionEmail.test($gmail.value)){
    alert("El email no es valido");
    $gmail.style.border="1px solid red";
    return false; 
  }
  if (!expresionNom.test($nombre.value)){
    alert("El nombre no es valido");
    $nombre.style.border="1px solid red";
    return false; 
  }
  if (!expresionMensaje.test($mensaje.value)){
    alert("El mensaje no es valido");
    $mensaje.style.border="1px solid red";
    return false; 
  }
  return true;
}

document.addEventListener("click", (e)=>{
  if (e.target === $enviar){
    validacionForm();
  }
});

// ---------------------------------------------------

// -----------------Local Storage-----------------

const form = document.getElementById("formulario");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  localStorage.setItem("Nombre", $nombre.value);
  localStorage.setItem("Email", $gmail.value);
  localStorage.setItem("Mensaje", $mensaje.value);
  form.reset();
  alert("Formulario enviado");
});

// --------------------------------------------------- 