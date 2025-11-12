const apiUrl = "https://api.jikan.moe/v4/top/anime?type=ona";
        const select = document.getElementById("Select");
        const tableBody = document.querySelector("#Table tbody");
        let animeList = [];

        function renderTable(data) {
            tableBody.innerHTML = "";
            data.forEach(anime => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${anime.title_english || "N/A"}</td>
                    <td>${anime.title_japanese || "N/A"}</td>
                    <td><img src="${anime.images.jpg.image_url}" alt="imagen"></td>
                    <td>${anime.episodes || "N/A"}</td>
                    <td>${anime.duration || "N/A"}</td>
                `;
                tableBody.appendChild(row);
            });
        }

        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                animeList = data.data; 
                animeList.forEach(anime => {
                    const option = document.createElement("option");
                    option.value = anime.title;
                    option.textContent = anime.title;
                    select.appendChild(option);
                });
                renderTable(animeList);
            })
            .catch(error => console.error("Error al cargar los datos:", error));

        select.addEventListener("change", () => {
            const selectedTitle = select.value;
            if (!selectedTitle) {
                renderTable(animeList);
            } else {
                const filtered = animeList.filter(anime => anime.title === selectedTitle);
                renderTable(filtered);
            }
        });