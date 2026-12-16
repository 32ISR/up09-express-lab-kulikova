const express = require('express')
const pizzasRouter = require('./routes/pizzas')

const app = express()

app.use(express.json())

app.use((req, res, next) => {
  const startedAt = new Date()

  res.on('finish', () => {
    console.log(startedAt, req.method, req.originalUrl)
  })

    // TODO: напечатайте в консоль startedAt, req.method и req.originalUrl когда запрос закончится
  next()
})

app.get('/', (req, res) => {
  // TODO: верните в json ответе приветственное сообщение
  res.json({
    message: "welcome"
  })
})

// TODO: подключение роутера вашей сущности
app.use("/api/pizzas", pizzasRouter)

// TODO: ответьте статусом 404 и json с сообщением,
app.use((req, res) => {
    res.json({error: `Маршрут ${req.originalUrl} не найден`}).status(404)
})
module.exports = app