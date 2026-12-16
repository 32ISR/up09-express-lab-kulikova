const express = require('express')

const router = express.Router()

let pizzas = [
    {
        id: 1327451274528,
        title: "Пицца пеперони",
        size: 30,
        price: 700,
        inStock: true        
    },
    {
        id: 1327451274528,
        title: "Пицца 4 сыра",
        size: 30,
        price: 650,
        inStock: true 
    },
    {
        id: 1327451274528,
        title: "Пицца гавайская",
        size: 30,
        price: 800,
        inStock: true 
    }
]

router.get('/', (req, res) => {
    // TODO: верните все товары
    res.status(200).json(pizzas)
})

router.post("/", (req, res) => {
    const { title, size, price } = req.body

    if (String(title).trim().length < 3) return res.status(401).json({error: "Поле 'title' обязательное, мин. 3 символа"})

    const newPizza = { 
        id: Date.now(),
        title: title.trim(),
        size: size ?? null,
        price: price ?? null,
        inStock: false
    }

    pizzas.push(newPizza)
    return res.status(201).json(newPizza)
})

// TODO: найдите товар по id и верните его
router.get("/:id", (req, res) => {
    const { id } = req.params

    const pizza = pizzas.find((el) => el.id === Number(id))

    if (!pizza) return res.status(404).json({error: "Пицца не была найдена"})

    res.status(200).json(pizza)
})

// TODO: обновите товар по id
router.patch("/:id", (req, res) => {
    const { id: paramId } = req.params

    const pizzaIndex = pizzas.findIndex((el) => el.id === Number(paramId))

    if (pizzaIndex === -1) return res.status(404).json({error: "Пицца не была найдена"})
    
    const {id, ...changes} = req.body

    pizzas[pizzaIndex] = {...pizzas[pizzaIndex], ...changes}

    res.status(200).json(pizzas[pizzaIndex])
})

// TODO: удалите товар по id
router.delete("/:id", (req, res) => {
    const { id } = req.params

    const pizza = pizzas.find((el) => el.id === Number(id))

    if (!pizza) return res.status(404).json({error: "Пицца не была найдена"})

    pizzas = pizzas.filter(el => el.id !== Number(id))

    res.status(204).end()
})


module.exports = router