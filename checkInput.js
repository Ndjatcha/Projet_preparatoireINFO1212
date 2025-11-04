const checkuserInput = {

    isValidUsername : function(input) {
        // BEGIN STRIP
        function ContainSpecialCaracter(str) {
        const trimmed = str.trim();
        const regex = /[^A-Za-z0-9_]/;
        return regex.test(name);
}
function LimiteAccepted(str){
        console.log(input);
        console.log(input.length);
        if(input.length < 6 || input.length > 15){
            return false;
        }
        return true;
        // END STRIP

    }
     // Validation finale
    return LimiteAccepted(input) && !ContainSpecialCaracter(input);
},


    isValidPassword : function(input) {
       // BEGIN STRIP
function isOnlyLetters(str) {
    const trimmed = str.trim();
    const regex = /^[A-Za-z]+$/;             // ^ et $ assurent que toute la chaîne correspond à A-Z ou a-z
    return regex.test(trimmed);
}
function isOnlyDigits(str) {
    const trimmed = str.trim();               // Supprime les espaces au début et à la fin
    const regex = /^\d+$/;                    // ^ et $ assurent que la chaîne entière correspond à \d+ (1 ou plusieurs chiffres)
    return regex.test(trimmed);
}
function Limite(str){
        trimmed = str.trim();
        console.log(trimmed);
        console.log(trimmed.length);
        if(trimmed.length < 6 || trimmed.length > 15){
            return false;
        }
        return true;
}
        // END STRIP
         // Validation finale
    return (isOnlyDigits(input) || isOnlyLetters(input)) && Limite(input);
    },

    isValidEmail : function(input) {
function Limite(str){
        trimmed = str.trim();
        console.log(trimmed);
        console.log(trimmed.length);
        if(trimmed.length < 10 || trimmed.length > 15){
            return false;
        }
        return true;
}
        function ContainDomain(str) {
        if(str.indexOf('@') == -1){
            return false;
        }
         return true;
}
    return ContainDomain(input) && Limite(input);
    }

}

module.exports = {
    checkUserInput: checkuserInput
}