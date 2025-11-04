
// Cards detail
const createShowCard = (tvShow) => {
    console.log(tvShow)
    const card = document.createElement('div');
    card.classList.add('tvshow-card');

    const infoDiv = document.createElement('div');
    infoDiv.classList.add('tvshow-info');
  
    const name = document.createElement('h2');
    name.classList.add('tvshow-name');
    name.textContent = tvShow.name;

    const typeDiv = document.createElement('div');
    typeDiv.classList.add('tvshow-types');

    if (tvShow.genres && tvShow.genres.length > 0) {
        tvShow.genres.forEach(genre => {
            const typeSpan = document.createElement('span');
            typeSpan.classList.add('tvshow-type', genre);
            typeSpan.textContent = genre;
            typeDiv.appendChild(typeSpan);
        });
    }

    infoDiv.appendChild(name);
    infoDiv.appendChild(typeDiv);

    const imageContainer = document.createElement('div');
    imageContainer.classList.add('tvshow-image-container');

    const image = document.createElement('img');
    image.classList.add('tvshow-image');
    image.src = tvShow.image.medium;
    image.alt = tvShow.name;

    imageContainer.appendChild(image);

    const summaryContainer = document.createElement('div');
    summaryContainer.classList.add('tvshow-summary-container');
    summaryContainer.innerHTML = tvShow.summary || 'No summary available.';

    card.appendChild(imageContainer);
    card.appendChild(infoDiv);
    card.appendChild(summaryContainer);

    card.onclick = () => showTvShowDetails(tvShow);

    return card;
};

const showSearchResults = (tvShow) => {
    const card = document.createElement('div');
    card.classList.add('tvshow-card');
};

// Initial load
const loadTvShows = async() => {
    const tvShowsGrid = document.getElementById('tvshow-grid');

    try {
        const response = await axios.get('https://api.tvmaze.com/shows');
        const shows = response.data;
        tvShowsGrid.innerHTML = '';

        for (const show of shows) {
            const tvShowCard = createShowCard(show);
            tvShowsGrid.appendChild(tvShowCard);
        }
    } catch (error) {
        console.error('Error fetching Shows data:', error)
    }
}
document.addEventListener('DOMContentLoaded', loadTvShows);

// Select a TV for Details
const showTvShowDetails = async(tvShow) => {
    const tvShowsGrid = document.getElementById('tvshow-grid');
    tvShowsGrid.innerHTML = '';
    try {
        const response = await axios.get(`https://api.tvmaze.com/shows/${tvShow.id}/episodes`);
        response.data.forEach(showDetail => {
            // console.log(showDetail)
            const tvshowCard = createShowCard(showDetail);
            tvShowsGrid.appendChild(tvshowCard);
        });
    } catch (error) {
        console.error('Error fetching TV Show datail:', error);
    }
};


// Search by TV Show
const searchTvShow = async() => {
    const showName = document.getElementById('shows-search').value.toLowerCase();
    if( showName ) {
        try {
            const response = await axios.get(`https://api.tvmaze.com/search/shows?q=${showName}`);
            const tvShowsGrid = document.getElementById('tvshow-grid');
            tvShowsGrid.innerHTML = '';
            
            response.data.forEach(result => {
                const tvshowCard = createShowCard(result.show);
                tvShowsGrid.appendChild(tvshowCard);
            });
        } catch (error) {
            console.error('Error fetching TV Show data:', error);
        }
    }
};

document.getElementById('back-label').addEventListener('click', loadTvShows);
document.getElementById('search-button').addEventListener('click', searchTvShow);
document.getElementById('shows-search').addEventListener('keypress', function(e) {
    if(e.key === 'Enter') {
        console.log('Search TV Show')
        searchTvShow();
    }
});