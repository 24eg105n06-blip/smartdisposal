// Smart Disposal Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadBins();
    if (document.getElementById('building')) {
        document.getElementById('building').addEventListener('change', filterBins);
    }
});

async function loadBins() {
    try {
        const bins = await API.getAllBins();
        displayBins(bins);
    } catch (error) {
        console.error('Failed to load bins:', error);
        displayError('Failed to load bins. Using sample data.');
        // Fallback to mock data if API fails
        loadMockBins();
    }
}

function loadMockBins() {
    // Fallback mock data
    const bins = [
        { id: 1, building: 'A', type: 'General', level: 45, capacity: 100 },
        { id: 2, building: 'A', type: 'Recycling', level: 30, capacity: 80 },
        { id: 3, building: 'B', type: 'General', level: 70, capacity: 100 },
        { id: 4, building: 'B', type: 'Organic', level: 15, capacity: 60 }
    ];
    displayBins(bins);
}

function displayBins(bins) {
    const binsContainer = document.getElementById('bins');
    if (!binsContainer) return;
    
    binsContainer.innerHTML = '';

    bins.forEach(bin => {
        const binCard = document.createElement('div');
        binCard.className = 'bin-card';
        const fillPercentage = (bin.level / bin.capacity) * 100;
        if (fillPercentage > 80) {
            binCard.classList.add('full');
        }

        binCard.innerHTML = `
            <h3>Bin ${bin.id}</h3>
            <p>Building: ${bin.building}</p>
            <p>Type: ${bin.type}</p>
            <p>Level: ${bin.level}/${bin.capacity} (${Math.round(fillPercentage)}%)</p>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${fillPercentage}%"></div>
            </div>
            <button onclick="refreshBin(${bin.id})">Refresh</button>
        `;

        binsContainer.appendChild(binCard);
    });
}

function displayError(message) {
    const binsContainer = document.getElementById('bins');
    if (binsContainer) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        binsContainer.appendChild(errorDiv);
    }
}

async function filterBins() {
    const selectedBuilding = document.getElementById('building').value;
    try {
        let bins = await API.getAllBins();
        if (selectedBuilding !== 'all') {
            bins = bins.filter(bin => bin.building === selectedBuilding);
        }
        displayBins(bins);
    } catch (error) {
        console.error('Error filtering bins:', error);
    }
}

async function refreshBin(binId) {
    try {
        const bin = await API.getBinById(binId);
        console.log('Bin refreshed:', bin);
        loadBins(); // Reload all bins
        showNotification(`Bin ${binId} refreshed successfully`);
    } catch (error) {
        console.error('Error refreshing bin:', error);
        showNotification('Failed to refresh bin', 'error');
    }
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}
            if (building !== selectedBuilding) {
                bin.style.display = 'none';
            } else {
                bin.style.display = 'block';
            }
        });
    }
}

function refreshBin(binId) {
    // Simulate refreshing a specific bin
    alert(`Refreshing data for Bin ${binId}`);
    // In real app, make AJAX call to update bin data
}