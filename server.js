import mongoose from 'mongoose'
import dotenv from 'dotenv'
import app from './app.js'

dotenv.config()

const PORT = process.env.PORT || 3000

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('🔥 Mongo conectado')
    app.listen(PORT, () =>
      console.log(`🚀 Servidor en puerto ${PORT}`)
    )
  })
  .catch(err => console.log(err))