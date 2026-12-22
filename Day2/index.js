const catMe = require('cat-me')
const dogMe = require('dog-me')
const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('cat-dog?', (pet) => {
    if(pet === 'cat') {
        console.log(catMe())
    }else if(pet === 'dog') {
        console.log(dogMe())
    }
    else {
        console.log('Please choose either cat or dog')
    }
    rl.close()
})