function mostrar(id){

let eventos = document.querySelectorAll(".evento");

eventos.forEach(function(e){
e.style.display = "none";
});

document.getElementById(id).style.display = "block";

}