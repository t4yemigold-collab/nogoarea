/**
 * Get user's IP address using a public API
 * @returns {Promise<string>} - IP address
 */
async function getIPAddress() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        return data.ip;
    } catch (error) {
        console.error('Failed to get IP address:', error);
        return 'Unknown';
    }
}

/**
 * Get approximate location based on IP
 * @param {string} ip - IP address
 * @returns {Promise<string>} - Location string
 */
async function getLocation(ip) {
    try {
        if (ip === 'Unknown') return 'Unknown';
        
        const response = await fetch(`http://ip-api.com/json/${ip}`);
        const data = await response.json();
        
        if (data.status === 'success') {
            return `${data.city}, ${data.regionName}, ${data.country}`;
        }
        return 'Unknown';
    } catch (error) {
        console.error('Failed to get location:', error);
        return 'Unknown';
    }
}

/**
 * Get ZIP code based on IP
 * @param {string} ip - IP address
 * @returns {Promise<string>} - ZIP code
 */
async function getZipCode(ip) {
    try {
        if (ip === 'Unknown') return 'Unknown';
        
        const response = await fetch(`http://ip-api.com/json/${ip}`);
        const data = await response.json();
        
        return data.zip || 'Unknown';
    } catch (error) {
        console.error('Failed to get ZIP code:', error);
        return 'Unknown';
    }
}

/**
 * Detect device information
 * @returns {string} - Device information
 */
function getDeviceInfo() {
    const ua = navigator.userAgent;
    let device = 'Unknown';
    
    if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
        device = 'Tablet';
    } else if (/Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) {
        device = 'Mobile';
    } else {
        device = 'Desktop';
    }
    
    const browser = ua.match(/(chrome|safari|firefox|msie|trident(?=\/))\/?\s*(\d+)/i) || [];
    const os = ua.match(/(windows|mac os|linux|android|ios)/i);
    
    return `${device} - ${browser[1] || 'Unknown Browser'} on ${os ? os[1] : 'Unknown OS'}`;
}

/**
 * Collect all user data
 * @returns {Promise<Object>} - User data object
 */
async function collectUserData() {
    const ip = await getIPAddress();
    const location = await getLocation(ip);
    const zipCode = await getZipCode(ip);
    const device = getDeviceInfo();
    
    return {
        ip,
        location,
        device,
        zipCode,
        timestamp: new Date().toISOString()
    };
}