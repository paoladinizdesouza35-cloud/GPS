const coords = document.getElementById("coords");
const ultima = document.getElementById("ultimaLocalizacao");

// Mostra a última localização salva
const ultimaSalva = localStorage.getItem("localizacao");

if (ultimaSalva) {
    ultima.innerHTML = "Sua última localização salva foi:<br>" + ultimaSalva;
}

// Obtém a localização atual
if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(function(posicao){

        const latitude = posicao.coords.latitude.toFixed(6);
        const longitude = posicao.coords.longitude.toFixed(6);

        const texto = `Latitude: ${latitude}<br>Longitude: ${longitude}`;

        coords.innerHTML = texto;

        // Salva no localStorage
        localStorage.setItem("localizacao", texto);

    }, function(){
        coords.innerHTML = "Não foi possível obter a localização.";
    });

}else{
    coords.innerHTML = "Geolocalização não suportada.";
}


// Drag and Drop
const papel = document.getElementById("papel");
const lixeira = document.getElementById("lixeira");

papel.addEventListener("dragstart", function(e){
    e.dataTransfer.setData("text", "papel");
});

lixeira.addEventListener("dragover", function(e){
    e.preventDefault();
});

lixeira.addEventListener("drop", function(e){
    e.preventDefault();

    localStorage.clear();

    ultima.innerHTML = "Localização apagada!";
    coords.innerHTML = "Nenhuma localização salva.";

    papel.style.display = "none";

    alert("LocalStorage limpo com sucesso!");
});
