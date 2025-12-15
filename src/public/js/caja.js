
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const meridiem = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;
    hours = hours.toString().padStart(2, '0');

    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const timeout = `${hours}:${minutes}:${seconds} ${meridiem}`;
    document.getElementById("clock").textContent = timeout;
}

updateClock();
setInterval(updateClock, 1000);

// Buscar productos
document.getElementById('buscarProductos').addEventListener('keyup', function() {
    var searchTerm = this.value;
    // Enviar la solicitud al servidor para buscar productos con el término de búsqueda
    fetch('/buscar-productos', {
        method: 'post',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ searchTerm: searchTerm })
    })
    .then(response => response.json())
    .then(data => {
        const tbody = document.querySelector('#resultadoBusqueda tbody');
        // Limpiar el contenido anterior de la tabla
        tbody.innerHTML = '';
    
        // Iterar sobre los productos encontrados
        data.productos.forEach(producto => {
            // Crear una nueva fila
            const tr = document.createElement('tr');
    
            // Crear celdas y asignar valores
            const nombreCell = document.createElement('td');
            nombreCell.textContent = producto.NombreProducto;
    
            const codigoCell = document.createElement('td');
            codigoCell.textContent = producto.idProducto;
    
            const precioCell = document.createElement('td');
            precioCell.textContent = producto.Precio;
    
            const cantidadCell = document.createElement('td');
            cantidadCell.textContent = producto.CantDisp;

            // Crear la celda para acciones
            const accionesCell = document.createElement('td');
    
            // Crear el botón "Agregar al Ticket"
            const agregarButton = document.createElement('button');
            agregarButton.textContent = 'Agregar';
    
            // Añadir evento de clic al botón
            agregarButton.addEventListener('click', function() {
                // Lógica para agregar el producto al ticket
                // Por ejemplo:
                agregarProductoAlTicket(producto.idProducto, producto.NombreProducto, 1, producto.Precio, producto.CantDisp);
            });
    
            // Agregar el botón al celular de acciones
            accionesCell.appendChild(agregarButton);
    
            // Agregar celdas a la fila
            tr.appendChild(nombreCell);
            tr.appendChild(codigoCell);
            tr.appendChild(precioCell);
            tr.appendChild(cantidadCell);
            tr.appendChild(accionesCell); // Agregamos la celda de acciones a la fila
    
            // Agregar fila a la tabla
            tbody.appendChild(tr);
        });
    })
});

// Función para agregar producto al ticket
function agregarProductoAlTicket(idProducto, nombreProducto, cantidad, precioUnitario, cantidadDisponible) {
    // Obtener la tabla del ticket
    const ticketTableBody = document.querySelector('#listaProductos tbody');

    // Buscar si el producto ya está en el ticket
    const existingRow = Array.from(ticketTableBody.children).find(row => row.cells[1].textContent === nombreProducto);

    if (existingRow) {
        // Si el producto ya está en el ticket, actualizar la cantidad y el precio total
        const cantidadCell = existingRow.cells[2].querySelector('input[type="number"]');
        const cantidadActual = parseInt(cantidadCell.value);
        const nuevaCantidad = cantidadActual + cantidad;
        
        // Verificar si la nueva cantidad supera el stock disponible
        if (nuevaCantidad > cantidadDisponible) {
            alert('No hay suficientes productos disponibles.');
            return;
        }

        // Actualizar la cantidad
        cantidadCell.value = nuevaCantidad;

        // Actualizar el precio total
        existingRow.cells[3].textContent = (precioUnitario * nuevaCantidad).toFixed(2);
    } else {
        // Crear una nueva fila para el producto en el ticket
        const ticketRow = document.createElement('tr');

        // Crear celdas para los datos del producto
        const idCell = document.createElement('td');
        idCell.textContent = idProducto;
        idCell.style.display = 'none'; // Ocultar la celda de idProducto
        idCell.classList.add('idProducto'); // Agregar una clase para identificar la celda de idProducto
        ticketRow.appendChild(idCell); // Agregar la celda de idProducto a la fila del ticket

        const nombreCell = document.createElement('td');
        nombreCell.textContent = nombreProducto;

        const cantidadCell = document.createElement('td');
        const cantidadInput = document.createElement('input');
        cantidadInput.type = 'number';
        cantidadInput.value = cantidad; // Valor inicial
        cantidadInput.min = 1; // Mínimo valor permitido
        cantidadInput.addEventListener('input', function() {
            // Verificar si la cantidad ingresada es un número válido
            if (!isNaN(this.value) && parseInt(this.value) > 0) {
                // Verificar si la nueva cantidad supera el stock disponible
                if (parseInt(this.value) > cantidadDisponible) {
                    alert('No hay suficientes productos disponibles.');
                    this.value = cantidadActual; // Restaurar la cantidad anterior
                } else {
                    // Actualizar el precio total cuando se cambia la cantidad
                    const nuevoPrecio = precioUnitario * parseInt(this.value);
                    this.parentNode.nextSibling.textContent = isNaN(nuevoPrecio) ? '0.00' : nuevoPrecio.toFixed(2);
                }
            } else {
                // Si la cantidad ingresada no es válida, mostrar un precio de 0.00
                this.parentNode.nextSibling.textContent = '0.00';
            }
            calcularTotal(); // Actualizar el precio total al cambiar la cantidad
        });
        cantidadCell.appendChild(cantidadInput);

        const precioCell = document.createElement('td');
        precioCell.textContent = (precioUnitario * cantidad).toFixed(2);

        // Crear la celda para el botón "Eliminar Producto"
        const eliminarCell = document.createElement('td');
        const eliminarButton = document.createElement('button');
        eliminarButton.textContent = 'Eliminar';
        eliminarButton.addEventListener('click', function() {
            eliminarProductoDelTicket(idProducto);
        });
        eliminarCell.appendChild(eliminarButton);

        // Agregar las celdas a la fila del ticket
        ticketRow.appendChild(idCell);
        ticketRow.appendChild(nombreCell);
        ticketRow.appendChild(cantidadCell); // Agregar la celda de cantidad
        ticketRow.appendChild(precioCell);
        ticketRow.appendChild(eliminarCell); // Agregar la celda de eliminar al ticket

        // Agregar la fila del ticket a la tabla del ticket
        ticketTableBody.appendChild(ticketRow);
    }
    calcularTotal();
    
}
// Función para eliminar un producto del ticket
function eliminarProductoDelTicket(idProducto) {
    const ticketTableBody = document.querySelector('#listaProductos tbody');
    const rows = ticketTableBody.children;

    for (let i = 0; i < rows.length; i++) {
        if (rows[i].cells[1].textContent === idProducto) {
            ticketTableBody.removeChild(rows[i]);
            break;
        }
    }
    calcularTotal();
}


// Limpiar el ticket
document.getElementById('limpiar').addEventListener('click', function() {
    const ticketTableBody = document.querySelector('#listaProductos tbody');
    ticketTableBody.innerHTML = '';
    calcularTotal(); // Actualizar el precio total al limpiar el ticket
});

// Función para calcular el precio total
function calcularTotal() {
    let total = 0;
    document.querySelectorAll('#listaProductos tbody tr').forEach(row => {
        total += parseFloat(row.cells[3].textContent);
    });
    document.getElementById('total').textContent = total.toFixed(2);
}


// Función para manejar el pago
document.getElementById('pagar').addEventListener('click', function() {
    // Obtener la tabla del ticket
    const ticketTableBody = document.querySelector('#listaProductos tbody');

    // Crear una matriz para almacenar los detalles de venta
    const detallesVenta = [];

    // Iterar sobre las filas del ticket y obtener los detalles de venta
    ticketTableBody.querySelectorAll('tr').forEach(row => {
        const idProducto = row.querySelector('.idProducto').textContent; // Obtener el idProducto
        const nombreProducto = row.cells[1].textContent;
        const cantidad = parseInt(row.cells[2].querySelector('input[type="number"]').value);
        const precioUnitario = parseFloat(row.cells[3].textContent);

        // Agregar el detalle de venta a la matriz
        detallesVenta.push({
            idProducto: idProducto,
            nombreProducto: nombreProducto,
            cantidad: cantidad,
            precioUnitario: precioUnitario
        });
    });

    // Enviar los detalles de venta al servidor para procesar el pago
    fetch('/realizar-pago', {
        method: 'post',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ detallesVenta: detallesVenta })
    })
    .then(response => {
        if (response.ok) {
            // Si la respuesta del servidor es exitosa, limpiar el ticket y actualizar el precio total
            ticketTableBody.innerHTML = '';
            document.getElementById('total').textContent = '0.00';
            alert('Pago realizado exitosamente.');
        } else {
            alert('Error al procesar el pago. Por favor, inténtalo de nuevo.');
        }
    })
    .catch(error => {
        console.error('Error al realizar la solicitud:', error);
        alert('Error al comunicarse con el servidor. Por favor, inténtalo de nuevo más tarde.');
    });
});
