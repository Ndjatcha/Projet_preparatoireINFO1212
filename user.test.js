const checkUserInput = require('./checkInput');

// Test de la validation du nom utilisateur
describe('Validation du nom d\'utilisateur', () => {
test("Nom vide doit être invalide", () => {
    expect(checkUserInput.isValidUsername("")).toBe(false);
});
test("Nom contenant des caracteres speciaux est invalide", () => {
    expect(checkUserInput.isValidUsername("@nge")).toBe(false);
});
test('Nom avec moins de 6 caractères doit être invalide', () => {
        // appelle la fonction avec "abc"
        // vérifie que le résultat est false
        expect(checkUserInput.isValidUsername("abc")).toBe(false);
    });
test('Nom avec 6 caractères ou plus doit être valide', () => {
        // appelle la fonction avec "monNom"
        // vérifie que le résultat est true
    expect(checkUserInput.isValidUsername("monNom")).toBe(true);
    });
});
// Tests de la validation du mot de passe
 describe('Validation du mot de passe', () => {
test("mot de passe vide doit être invalide", () => {
    expect(checkUserInput.isValidPassword("")).toBe(false);
});
test("mot de passe contenant uniquement des caracteres est invalide", () => {
    expect(checkUserInput.isValidPassword("angelove")).toBe(false);
});
test("mot de passe contenant uniquement des chiffres est invalide", () => {
    expect(checkUserInput.isValidPassword("1234567")).toBe(false);
});
test('Mot de passe avec moins de 6 caractères doit être invalide', () => {
        // appelle la fonction avec "abc"
        // vérifie que le résultat est false
        expect(checkUserInput.isValidPassword("abc")).toBe(false);
    });
test('Mot de passe avec 6 caractères ou plus doit être valide', () => {
        // appelle la fonction avec "monNom123"
        // vérifie que le résultat est true
    expect(checkUserInput.isValidPassword("monNom123")).toBe(true);
    });
});
// Tests de la validation de l'adresse mail
 describe('Validation de l\'adresse mail', () => {
test("adresse email vide doit être invalide", () => {
    expect(checkUserInput.isValidEmail("")).toBe(false);
});
test("Adresse email sans domaine est invalide", () => {
    expect(checkUserInput.isValidPassword("angegmail.com")).toBe(false);
});
test('Adresse email avec moins de 10 caractères doit être invalide', () => {
        // appelle la fonction avec "abc"
        // vérifie que le résultat est false
        expect(checkUserInput.isValidEmail("abc")).toBe(false);
    });
test('Adresse email avec plus de 10 caracteres et avec un domaine doit être valide', () => {
        // vérifie que le résultat est true
    expect(checkUserInput.isValidPassword("etudiant@student.uclouvain.be")).toBe(true);
    });
});