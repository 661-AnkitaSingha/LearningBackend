const dns = require('dns')
dns.setServers(['8.8.8.8', '1.1.1.1'])

const mongoose = require('mongoose')

function connectToDB(){
    mongoose.connect('mongodb+srv://ankitasingha9835_db_user:384TRIx9SFe1bWnp@cluster0.sdhiwyc.mongodb.net/')
    .then(() => {
        console.log('Connected to MongoDB')
    })
}

module.exports = connectToDB