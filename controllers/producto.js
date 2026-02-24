import Producto from '../models/producto.js'

export const crearProducto = async (req, res) => {
  try {
    const producto = await Producto.create(req.body)
    res.status(201).json(producto)
  } catch (error) {
    res.status(400).json({ mensaje: error.message })
  }
}

export const obtenerProductos = async (req, res) => {
  const productos = await Producto.find()
  res.status(200).json(productos)
}

export const obtenerProductoPorId = async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id)
    if (!producto)
      return res.status(404).json({ mensaje: 'Producto no encontrado' })

    res.status(200).json(producto)
  } catch (error) {
    res.status(400).json({ mensaje: error.message })
  }
}

export const actualizarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!producto)
      return res.status(404).json({ mensaje: 'Producto no encontrado' })

    res.status(200).json(producto)
  } catch (error) {
    res.status(400).json({ mensaje: error.message })
  }
}

export const eliminarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndDelete(req.params.id)

    if (!producto)
      return res.status(404).json({ mensaje: 'Producto no encontrado' })

    res.status(200).json({ mensaje: 'Producto eliminado' })
  } catch (error) {
    res.status(400).json({ mensaje: error.message })
  }
}