import request from 'supertest'
import mongoose from 'mongoose'
import app from '../app.js'
import Producto from '../models/producto.js'

beforeAll(async () => {
  await mongoose.connect('mongodb://localhost:27017/testdb')
})

afterAll(async () => {
  await mongoose.connection.close()
})

afterEach(async () => {
  await Producto.deleteMany()
})

describe('CRUD API Productos', () => {

  test('POST - Crear producto', async () => {
    const res = await request(app)
      .post('/api/productos')
      .send({
        nombre: 'Laptop',
        precio: 2500,
        categoria: 'Tecnologia',
        codigo: 'PROD001',
        stock: 10
      })

    expect(res.statusCode).toBe(201)
    expect(res.body.nombre).toBe('Laptop')
  })

  test('GET - Obtener todos', async () => {
    await Producto.create({
      nombre: 'Mouse',
      precio: 50,
      categoria: 'Tecnologia',
      codigo: 'PROD002',
      stock: 5
    })

    const res = await request(app).get('/api/productos')
    expect(res.statusCode).toBe(200)
    expect(res.body.length).toBe(1)
  })

  test('GET por ID', async () => {
    const producto = await Producto.create({
      nombre: 'Teclado',
      precio: 100,
      categoria: 'Tecnologia',
      codigo: 'PROD003',
      stock: 7
    })

    const res = await request(app)
      .get(`/api/productos/${producto._id}`)

    expect(res.statusCode).toBe(200)
  })

  test('PUT - Actualizar producto', async () => {
    const producto = await Producto.create({
      nombre: 'Monitor',
      precio: 800,
      categoria: 'Tecnologia',
      codigo: 'PROD004',
      stock: 4
    })

    const res = await request(app)
      .put(`/api/productos/${producto._id}`)
      .send({ precio: 900 })

    expect(res.statusCode).toBe(200)
    expect(res.body.precio).toBe(900)
  })

  test('DELETE - Eliminar producto', async () => {
    const producto = await Producto.create({
      nombre: 'Tablet',
      precio: 1200,
      categoria: 'Tecnologia',
      codigo: 'PROD005',
      stock: 3
    })

    const res = await request(app)
      .delete(`/api/productos/${producto._id}`)

    expect(res.statusCode).toBe(200)
  })

})