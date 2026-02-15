document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('categorySearch');
    const activeFiltersContainer = document.getElementById('activeFilters');
    const modal = document.getElementById('talkModal');
    const modalBody = document.getElementById('modalBody');
    const closeButton = document.querySelector('.close-button');
    
    let allTalks = [];

    // Fetch talks from the API
    async function fetchTalks() {
        try {
            const response = await fetch('/api/talks');
            allTalks = await response.json();
            renderSchedule(allTalks);
        } catch (error) {
            console.error('Error fetching talks:', error);
            scheduleContainer.innerHTML = '<div class=\"no-results\">Failed to load schedule. Please try again later.</div>';
        }
    }

    // Render the schedule based on talks array
    function renderSchedule(talks, searchTerm = '') {
        if (talks.length === 0) {
            scheduleContainer.innerHTML = '<div class=\"no-results\">No talks found for this category.</div>';
            return;
        }

        scheduleContainer.innerHTML = talks.map(talk => {
            if (talk.isBreak) {
                return `
                    <div class="talk-card break">
                        <div class="time-slot">
                            ${talk.startTime} - ${talk.endTime}
                        </div>
                        <div class="talk-content">
                            <h3>${talk.title}</h3>
                        </div>
                    </div>
                `;
            }

            const categoriesHtml = talk.category.map(cat => {
                const isMatch = searchTerm && cat.toLowerCase().includes(searchTerm.toLowerCase());
                return `<span class="category ${isMatch ? 'match' : ''}">${cat}</span>`;
            }).join('');

            const speakersHtml = talk.speakers.length > 0 
                ? `<div class="speakers">Speakers: ${talk.speakers.join(' & ')}</div>` 
                : '';

            return `
                <div class="talk-card" onclick="openTalkDetails(${talk.id})">
                    <div class="time-slot">
                        <div class="time">${talk.startTime} - ${talk.endTime}</div>
                        <div class="duration">${talk.duration}</div>
                    </div>
                    <div class="talk-content">
                        <h3>${talk.title}</h3>
                        ${speakersHtml}
                        <p class="description">${talk.description.substring(0, 120)}${talk.description.length > 120 ? '...' : ''}</p>
                        <div class="categories">
                            ${categoriesHtml}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Modal logic
    window.openTalkDetails = (id) => {
        const talk = allTalks.find(t => t.id === id);
        if (!talk) return;

        modalBody.innerHTML = `
            <div class="modal-header">
                <h2>${talk.title}</h2>
                <div class="modal-meta">
                    <span>${talk.startTime} - ${talk.endTime}</span>
                    <span>${talk.duration}</span>
                </div>
            </div>
            <div class="modal-section">
                <h4>Speakers</h4>
                <p class="speakers-list">${talk.speakers.join(', ')}</p>
            </div>
            <div class="modal-section">
                <h4>Abstract</h4>
                <p class="modal-description">${talk.description}</p>
            </div>
            <div class="modal-section">
                <h4>Categories</h4>
                <div class="categories">
                    ${talk.category.map(cat => `<span class="category">${cat}</span>`).join('')}
                </div>
            </div>
        `;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    };

    closeButton.onclick = () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    // Filter talks by category
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.trim().toLowerCase();
        
        if (!searchTerm) {
            renderSchedule(allTalks);
            activeFiltersContainer.innerHTML = '';
            return;
        }

        const filteredTalks = allTalks.filter(talk => {
            if (talk.isBreak) return true; // Always show breaks? Or hide them? Let's show them for context.
            return talk.category.some(cat => cat.toLowerCase().includes(searchTerm));
        });

        renderSchedule(filteredTalks, searchTerm);
        
        activeFiltersContainer.innerHTML = `<span class="filter-tag">Filtering by: ${searchTerm}</span>`;
    });

    // Initial fetch
    fetchTalks();
});
