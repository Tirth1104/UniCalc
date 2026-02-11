module.exports = {
    id: 'network-bandwidth',
    name: 'Bandwidth & Download Time',
    category: 'Network',
    description: 'Calculate how long it takes to download a file.',
    fields: [
        { name: 'fileSize', label: 'File Size', type: 'number', required: true },
        { name: 'fileUnit', label: 'File Unit', type: 'select', options: ['KB', 'MB', 'GB', 'TB'], required: true },
        { name: 'speed', label: 'Internet Speed', type: 'number', required: true },
        { name: 'speedUnit', label: 'Speed Unit', type: 'select', options: ['Mbps', 'Gbps', 'KB/s', 'MB/s'], required: true }
    ],
    calculate: (inputs) => {
        const size = parseFloat(inputs.fileSize);
        const speed = parseFloat(inputs.speed);

        // Convert everything to Bits
        let sizeBits = 0;
        switch (inputs.fileUnit) {
            case 'KB': sizeBits = size * 8 * 1024; break;
            case 'MB': sizeBits = size * 8 * 1024 * 1024; break;
            case 'GB': sizeBits = size * 8 * 1024 * 1024 * 1024; break;
            case 'TB': sizeBits = size * 8 * 1024 * 1024 * 1024 * 1024; break;
        }

        let speedBps = 0;
        switch (inputs.speedUnit) {
            case 'Mbps': speedBps = speed * 1000 * 1000; break;
            case 'Gbps': speedBps = speed * 1000 * 1000 * 1000; break;
            case 'KB/s': speedBps = speed * 8 * 1024; break;
            case 'MB/s': speedBps = speed * 8 * 1024 * 1024; break;
        }

        if (speedBps === 0) throw new Error("Speed cannot be zero.");

        const seconds = sizeBits / speedBps;

        // Format time
        let timeStr = "";
        if (seconds < 60) {
            timeStr = `${seconds.toFixed(2)} seconds`;
        } else if (seconds < 3600) {
            timeStr = `${(seconds / 60).toFixed(2)} minutes`;
        } else {
            timeStr = `${(seconds / 3600).toFixed(2)} hours`;
        }

        return {
            result: `Time: ${timeStr}`,
            steps: [
                `File Size in bits: ${sizeBits.toExponential(2)} bits`,
                `Speed in bits/sec: ${speedBps.toExponential(2)} bps`,
                `Time = Size / Speed = ${seconds.toFixed(2)} seconds`
            ]
        };
    }
};
