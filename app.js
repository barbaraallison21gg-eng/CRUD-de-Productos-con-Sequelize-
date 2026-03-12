const sequelize = require('./database'); 
const Producto = require('./producto'); 

async function ejecutarCRUD() {
  try {
    // 1. Sincronizar Base de Datos (Crea la tabla si no existe)
    // { force: false } asegura que no borre los datos cada vez que reinicies
    await sequelize.sync({ force: false });
    console.log('--- Conexión y Sincronización Exitosa ---');

    // 2. CREAR (C)
    const laptop = await Producto.create({ nombre: 'Laptop Gamer', precio: 1500.99 });
    const mouse = await Producto.create({ nombre: 'Mouse Óptico', precio: 25.50 });
    console.log('Productos creados con éxito.');

    // 3. LEER (R)
    const todos = await Producto.findAll();
    console.log('Lista de Productos:', JSON.stringify(todos, null, 2));

    // 4. ACTUALIZAR (U)
    // Cambiaremos el precio de la Laptop (asumiendo ID 1)
    await Producto.update({ precio: 1350.00 }, {
      where: { nombre: 'Laptop Gamer' }
    });
    console.log('Producto actualizado.');

    // 5. BORRAR (D)
    // Borraremos el mouse
    await Producto.destroy({
      where: { nombre: 'Mouse Óptico' }
    });
    console.log('Producto eliminado.');

  } catch (error) {
    console.error('Error en la operación:', error);
  } finally {
    await sequelize.close(); // Cerramos la conexión al terminar
  }
}

ejecutarCRUD();