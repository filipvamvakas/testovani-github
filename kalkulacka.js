class kalkulacka {
    secti(a,b) {
    return a + b
    }

    odecti(a,b) {
    return a - b
    }

    vynasob(a,b) {
    return a * b
    }

    vydel(a,b) {
    return a / b
    }
}    

exports.kalkulacka = kalkulacka.test.js

/// Úkol - Unit testy

//class ValidatorHesla {
//    validuj(heslo) {
//        if (heslo.length <= 5) return false;
//        for (const znak of heslo) {
//            if (znak >= '0' && znak <= '9') return true;
//       }
//        return false;
//    }
//}

//exports.ValidatorHesla = ValidatorHesla;

//ValidatorHesla.test.js:
//const { ValidatorHesla } = require('./ValidatorHesla');

//test('Delší než 5 znaků a obsahuje číslici', () => {
//    const validator = new ValidatorHesla(); 
 //   expect(validator.validuj('abc123')).toBe(true); });
//test('Příliš krátké, i když obsahuje číslici', () => {
//    const validator = new ValidatorHesla(); 
//    expect(validator.validuj('ab1')).toBe(false); });
//test('Delší než 5 znaků, ale neobsahuje číslici', () => { 
//    const validator = new ValidatorHesla();
//    expect(validator.validuj('abcdef')).toBe(false); });
//test('Prázdné heslo', () => {
//    const validator = new ValidatorHesla();     
//   expect(validator.validuj('')).toBe(false); });