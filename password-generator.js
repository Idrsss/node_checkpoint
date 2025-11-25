const generator = require('generate-password');

function generatePassword() {
    const password = generator.generate({
        length: 12,
        numbers: true,
        uppercase: true,
        lowercase: true,
        symbols: true
    });
    
    console.log("Generated Password:", password);
}

generatePassword();
