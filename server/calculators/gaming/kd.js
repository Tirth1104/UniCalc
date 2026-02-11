module.exports = {
    id: 'gaming-kd',
    name: 'K/D Ratio',
    category: 'Gaming',
    description: 'Calculate Kill/Death Ratio.',
    fields: [
        { name: 'kills', label: 'Total Kills', type: 'number', required: true, min: 0 },
        { name: 'deaths', label: 'Total Deaths', type: 'number', required: true, min: 0 },
        { name: 'assists', label: 'Total Assists (optional for KDA)', type: 'number', required: false, min: 0 }
    ],
    calculate: (inputs) => {
        const k = parseFloat(inputs.kills);
        const d = parseFloat(inputs.deaths);
        const a = parseFloat(inputs.assists || 0);

        const kd = d === 0 ? k : k / d;
        const kda = d === 0 ? (k + a) : (k + a) / d;

        return {
            result: `K/D: ${kd.toFixed(2)}`,
            steps: [
                `Kills: ${k}, Deaths: ${d}`,
                `K/D Ratio = Kills / Deaths = ${kd.toFixed(2)}`,
                inputs.assists ? `KDA Ratio = (Kills + Assists) / Deaths = ${kda.toFixed(2)}` : 'No assists provided.'
            ]
        };
    }
};
