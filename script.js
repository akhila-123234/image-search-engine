const accessKey = "Nbiv8mcnVSTS4GB3Jvu_hXRPI-KpKe6eNenFtOrCMYU";
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const searchResult = document.getElementById('search-result');
const showMoreBtn = document.getElementById('show-more-btn');

let keyword="";
let page=1;

async function searchImages() {
    try {
        loader.style.display = "block"; // ✅ SHOW loader

        keyword = searchInput.value;

        const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to fetch images");
        }

        const data = await response.json();

        loader.style.display = "none"; // ✅ HIDE loader

        if(page === 1){
            searchResult.innerHTML = "";
        }

        const results = data.results;

        if(results.length === 0){
            searchResult.innerHTML = "<p>No images found. Try different keywords.</p>";
            showMoreBtn.style.display = "none";
            return;
        }

        results.map((result)=>{
            const imageWrapper = document.createElement('img');
            imageWrapper.src = result.urls.small;

            const imageLink = document.createElement('a');
            imageLink.href = result.links.html;
            imageLink.target = "_blank";
            imageLink.appendChild(imageWrapper);

            searchResult.appendChild(imageLink);
        });

        showMoreBtn.style.display = "block";

    } catch (error) {
        loader.style.display = "none"; // ✅ ALSO hide on error
        console.error(error);
        searchResult.innerHTML = "<p>Something went wrong. Please try again.</p>";
        showMoreBtn.style.display = "none";
    }
}

searchForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    if(searchInput.value.trim() === ""){
        alert("Please enter a search term");
        return;
    }

    page=1;
    searchImages();
});

showMoreBtn.addEventListener('click',()=>{
    page++;
    searchImages();
});