const Cilindro = require('./model/Cilindro')
const Cone = require('./model/Cone')

function principal(){
    let cilindro = new Cilindro(2,2)
    let areaCilindro = cilindro.calcularArea()
    let volumeCilindro = cilindro.calcularVolume()

    let cone = new Cone(2,2)
    let areaCone = cone.calcularArea()
    let volumeCone = cone.calcularVolume()

    console.log(`-----------CILINDRO------------`)
    console.log(`O valor da area do cilindro é : ${areaCilindro.toFixed(2)} `)
    console.log(`O valor do volume do cilindro é : ${volumeCilindro.toFixed(2)} `)
    console.log(`-----------CONE----------------`)
    console.log(`O valor da area do cone é : ${areaCone.toFixed(2)} `)
    console.log(`O valor do volume do cone é : ${volumeCone.toFixed(2)} `)
}
principal()