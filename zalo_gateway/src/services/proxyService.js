// proxyService.js
import fs from 'fs';
import path from 'path';
import { DATA_DIR } from './databaseService.js';

const proxiesFilePath = path.join(DATA_DIR, 'proxies.json');

const MAX_ACCOUNTS_PER_PROXY = 5;

class ProxyService {
    constructor() {
        this.RAW_PROXIES = [];
        try {
            if (fs.existsSync(proxiesFilePath)) {
                const data = fs.readFileSync(proxiesFilePath, 'utf8');
                const parsedData = JSON.parse(data);
                // Backward compatibility: map strings to objects
                this.RAW_PROXIES = parsedData.map(item => {
                    if (typeof item === 'string') {
                        return { url: item, location: 'Mặc định' };
                    }
                    return item;
                });
                
                // Save immediately if we converted format
                if (parsedData.length > 0 && typeof parsedData[0] === 'string') {
                    fs.writeFileSync(proxiesFilePath, JSON.stringify(this.RAW_PROXIES, null, 2));
                }
            }
        } catch (err) {
            console.error('Không thể đọc file proxies.json:', err);
            this.RAW_PROXIES = [];
        }
        
        this.PROXIES = this.RAW_PROXIES.map(p => ({ 
            url: p.url, 
            location: p.location || 'Mặc định', 
            usedCount: 0, 
            accounts: [] 
        }));
    }

    getAvailableProxyIndex() {
        for (let i = 0; i < this.PROXIES.length; i++) {
            if (this.PROXIES[i].usedCount < MAX_ACCOUNTS_PER_PROXY) {
                return i;
            }
        }
        return -1; // Không còn proxy trống
    }

    getAvailableProxyByLocation(location) {
        for (let i = 0; i < this.PROXIES.length; i++) {
            if (this.PROXIES[i].location === location && this.PROXIES[i].usedCount < MAX_ACCOUNTS_PER_PROXY) {
                return this.PROXIES[i];
            }
        }
        return null; // Không còn proxy trống cho location này
    }

    releaseProxySlot(proxyUrl) {
        const proxy = this.PROXIES.find(p => p.url === proxyUrl);
        if (proxy && proxy.usedCount > 0) {
            proxy.usedCount--;
            console.log(`Đã giải phóng slot proxy ${proxyUrl}, usedCount = ${proxy.usedCount}`);
            return true;
        }
        return false;
    }

    getLocations() {
        const locations = new Set(this.PROXIES.map(p => p.location));
        return Array.from(locations);
    }

    addProxy(proxyUrl, location = 'Mặc định') {
        const newProxy = { url: proxyUrl, location, usedCount: 0, accounts: [] };
        this.PROXIES.push(newProxy);
        this.RAW_PROXIES.push({ url: proxyUrl, location });
        fs.writeFileSync(proxiesFilePath, JSON.stringify(this.RAW_PROXIES, null, 2));
        return newProxy;
    }

    removeProxy(proxyUrl) {
        const index = this.PROXIES.findIndex(p => p.url === proxyUrl);
        if (index === -1) {
            throw new Error('Không tìm thấy proxy');
        }
        this.PROXIES.splice(index, 1);
        const rawIndex = this.RAW_PROXIES.findIndex(p => p.url === proxyUrl);
        if (rawIndex !== -1) {
            this.RAW_PROXIES.splice(rawIndex, 1);
        }
        fs.writeFileSync(proxiesFilePath, JSON.stringify(this.RAW_PROXIES, null, 2));
        return true;
    }

    getPROXIES() {
        return this.PROXIES;
    }
}

const proxyService = new ProxyService();

// Export instance
export { proxyService };

// Export các hàm tiện ích để compatibility với code cũ
export const getPROXIES = () => proxyService.getPROXIES();
export const getAvailableProxyIndex = () => proxyService.getAvailableProxyIndex();
export const addProxy = (proxyUrl, location) => proxyService.addProxy(proxyUrl, location);
export const removeProxy = (proxyUrl) => proxyService.removeProxy(proxyUrl);
export const releaseProxySlot = (url) => proxyService.releaseProxySlot(url);
