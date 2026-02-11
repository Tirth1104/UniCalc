module.exports = {
    id: 'network-subnet',
    name: 'IP Subnet Calculator',
    category: 'Network',
    description: 'Calculate network address, broadcast, and range.',
    fields: [
        { name: 'ip', label: 'IP Address', type: 'text', placeholder: '192.168.1.1', required: true },
        { name: 'cidr', label: 'CIDR (0-32)', type: 'number', placeholder: '24', required: true }
    ],
    calculate: (inputs) => {
        const ip = inputs.ip;
        const cidr = parseInt(inputs.cidr);

        if (cidr < 0 || cidr > 32) throw new Error('Invalid CIDR');
        if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)) throw new Error('Invalid IP format');

        // Helper to convert IP to long
        const ipToLong = (ip) => {
            return ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet), 0) >>> 0;
        };

        // Helper to convert long to IP
        const longToIp = (long) => {
            return [
                (long >>> 24) & 0xff,
                (long >>> 16) & 0xff,
                (long >>> 8) & 0xff,
                long & 0xff
            ].join('.');
        };

        const ipLong = ipToLong(ip);
        const mask = ~((1 << (32 - cidr)) - 1) >>> 0;
        const networkLong = ipLong & mask;
        const broadcastLong = networkLong | (~mask >>> 0);
        
        const network = longToIp(networkLong);
        const broadcast = longToIp(broadcastLong);
        const netmask = longToIp(mask);
        const hosts = Math.pow(2, 32 - cidr) - 2;

        return {
            result: `Network: ${network} / ${cidr}`,
            steps: [
                `IP Address: ${ip}`,
                `Netmask: ${netmask}`,
                `Network Address: ${network}`,
                `Broadcast Address: ${broadcast}`,
                `First Host: ${longToIp(networkLong + 1)}`,
                `Last Host: ${longToIp(broadcastLong - 1)}`,
                `Usable Hosts: ${hosts > 0 ? hosts : 0}`
            ]
        };
    }
};
