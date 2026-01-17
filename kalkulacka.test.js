const {kalkulacka} = require ("./kalkulacka")

test("Test sčítání" , () => {
    const kalkulacky = new kalkulacka ()
    expect (kalkulacka.secti(2,3)).toBe(5)
})