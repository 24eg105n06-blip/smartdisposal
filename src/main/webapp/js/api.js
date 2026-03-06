/**
 * Smart Disposal API Client
 * Handles all communication between frontend and backend
 */

const API = {
    BASE_URL: '/smartdisposal/api/bins', // Update context path if needed
    
    /**
     * Fetch all bins from the backend
     * @returns {Promise<Array>} Array of bin objects
     */
    async getAllBins() {
        try {
            const response = await fetch(`${this.BASE_URL}?action=getAllBins`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || 'Failed to fetch bins');
            }
        } catch (error) {
            console.error('Error fetching bins:', error);
            throw error;
        }
    },
    
    /**
     * Fetch a specific bin by ID
     * @param {number} binId - The ID of the bin
     * @returns {Promise<Object>} Bin object
     */
    async getBinById(binId) {
        try {
            const response = await fetch(`${this.BASE_URL}?action=getBinById&id=${binId}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || 'Bin not found');
            }
        } catch (error) {
            console.error(`Error fetching bin ${binId}:`, error);
            throw error;
        }
    },
    
    /**
     * Update the level of a bin
     * @param {number} binId - The ID of the bin
     * @param {number} level - The new level
     * @returns {Promise<Object>} Response from server
     */
    async updateBinLevel(binId, level) {
        try {
            const response = await fetch(`${this.BASE_URL}?action=updateBinLevel&binId=${binId}&level=${level}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                return data;
            } else {
                throw new Error(data.message || 'Failed to update bin');
            }
        } catch (error) {
            console.error(`Error updating bin ${binId}:`, error);
            throw error;
        }
    }
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
}
