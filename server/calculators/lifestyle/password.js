module.exports = {
    id: 'lifestyle-password',
    name: 'Password Generator',
    category: 'Lifestyle',
    description: 'Generate secure passwords.',
    fields: [
        { name: 'length', label: 'Length', type: 'number', required: true, placeholder: '12' },
        { name: 'includeSymbols', label: 'Include Symbols?', type: 'select', options: ['Yes', 'No'], required: true }
    ],
    calculate: (inputs) => {
        const length = parseInt(inputs.length) || 12;
        const includeSymbols = inputs.includeSymbols === 'Yes';

        const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const numbers = "0123456789";
        const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

        let charset = letters + numbers;
        if (includeSymbols) charset += symbols;

        let password = "";
        for (let i = 0; i < length; i++) {
            password += charset.charAt(Math.floor(Math.random() * charset.length));
        }

        return {
            result: password,
            steps: [
                `Charset size: ${charset.length}`,
                `Generated random password of length ${length}`
            ]
        };
    }
};
