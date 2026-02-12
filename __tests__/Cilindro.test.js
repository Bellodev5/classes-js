const Cilindro = require('../model/Cilindro')

describe('Teste unitário da classe cilindro', ()=>{
    test('Calcular área', ()=>{
        const raio =3, altura =3
        const cilindro = new Cilindro(raio, altura)
        const resposta = 28.274
        expect(cilindro.calcularArea()).toBeCloseTo(resposta, 3)
    })
    test('Calcular área 2', ()=>{
        const raio =2, altura =2
        const cilindro = new Cilindro(raio, altura)
        const resposta = 12.566
        expect(cilindro.calcularArea()).toBeCloseTo(resposta, 3)
    })
    test('Calcular volume', ()=>{
        const raio =3, altura =3
        const cilindro = new Cilindro(raio, altura)
        const resposta = 84.823
        expect(cilindro.calcularVolume()).toBeCloseTo(resposta, 3)
    })
    test('Calcular volume 2', ()=>{
        const raio =6, altura =6
        const cilindro = new Cilindro(raio, altura)
        const resposta = 678.584
        expect(cilindro.calcularVolume()).toBeCloseTo(resposta, 3)
    })
})