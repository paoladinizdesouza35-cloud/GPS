const coords = document.getElementById("coords");
const ultima = document.getElementById("ultima");

// Mostra a última localização salva
const ultimaLocalizacao = localStorage.getItem("ultimaLocalizacao");

if (ultimaLocalizacao) {
    ultima.innerHTML = `
    Sua última localização salva foi:<br>${ultimaLocalizacao}`;
}

// Geolocalização
if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(
        (posicao) => {

            const lat = posicao.coords.latitude.toFixed(6);
            const lon = posicao.coords.longitude.toFixed(6);

            coords.innerHTML = `
            Latitude: ${lat}<br>
            Longitude: ${lon}`;

            localStorage.setItem(
                "ultimaLocalizacao",
                `Latitude: ${lat} | Longitude: ${lon}`
            );

        },

        () => {
            coords.textContent = "Permissão negada para acessar a localização.";
        }

    );

} else {

    coords.textContent = "Geolocalização não suportada.";

}

// Drag and Drop
const papel = document.getElementById("papel");
const lixeira = document.getElementById("lixeira");

papel.addEventListener("dragstart", (e)=>{
    e.dataTransfer.setData("text","papel");
});

lixeira.addEventListener("dragover",(e)=>{
    e.preventDefault();
});

lixeira.addEventListener("drop",(e)=>{
    e.preventDefault();

    localStorage.clear();

    ultima.innerHTML = "LocalStorage apagado!";

    coords.innerHTML = "Nenhuma localização salva.";

    papel.style.display = "none";

    alert("LocalStorage limpo com sucesso!");
});
