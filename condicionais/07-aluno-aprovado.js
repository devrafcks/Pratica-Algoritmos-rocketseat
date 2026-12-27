const nota1 = 4
const nota2 = 6.5
const nota3 = 5

const media = (nota1 + nota2 + nota3) / 3

console.log(`Média: ${media.toFixed(1)}`)

if (media >= 5) {
  console.log('Aluno aprovado')
} else {
  console.log('Aluno reprovado')
}
