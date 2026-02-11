module.exports = {
    id: 'gaming-dps',
    name: 'DPS Calculator',
    category: 'Gaming',
    description: 'Calculate Damage Per Second including crits.',
    fields: [
        { name: 'damage', label: 'Damage per Hit', type: 'number', required: true, min: 0 },
        { name: 'speed', label: 'Attack Speed (attacks/sec)', type: 'number', required: true, min: 0 },
        { name: 'critChance', label: 'Crit Chance (%)', type: 'number', required: false, min: 0, max: 100 },
        { name: 'critDamage', label: 'Crit Damage Multiplier (e.g., 2.0 for 200%)', type: 'number', required: false, min: 1 }
    ],
    calculate: (inputs) => {
        const dmg = parseFloat(inputs.damage);
        const speed = parseFloat(inputs.speed);
        const chance = parseFloat(inputs.critChance || 0) / 100;
        const critMult = parseFloat(inputs.critDamage || 2.0);

        const baseDps = dmg * speed;
        // Average damage per hit = (Non-Crit * (1-Chance)) + (Crit * Chance)
        // Non-Crit = dmg
        // Crit = dmg * critMult
        // Avg = dmg * (1 - chance) + (dmg * critMult * chance)
        // Avg = dmg * (1 - chance + critMult * chance)

        const avgHit = dmg * (1 - chance + (critMult * chance));
        const totalDps = avgHit * speed;

        return {
            result: `Total DPS: ${totalDps.toFixed(2)}`,
            steps: [
                `Base DPS: ${dmg} * ${speed} = ${baseDps.toFixed(2)}`,
                `Crit Chance: ${(chance * 100).toFixed(1)}%`,
                `Avg Damage per Hit: ${avgHit.toFixed(2)}`,
                `Total DPS: ${totalDps.toFixed(2)}`
            ]
        };
    }
};
