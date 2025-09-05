describe('Registro usuario', ()=>{
it ('direccion a ticketazo', ()=>{  

//direccion web
cy.visit('https://ticketazo.com.ar/auth/registerUser')

//datos de usuario
cy.get('[data-cy="input-nombres"]').type('Fulano')
cy.get('[data-cy="input-apellido"]').type('desk')
cy.get('[data-cy="input-telefono"]').type('3525636386')
cy.get('[data-cy="input-dni"]').type('30324735')
cy.get('[data-cy="select-provincia"]').click()
cy.wait(2000)

//Despligue de barra
cy.get('[data-cy="select-provincia"]').type('Córdoba{enter}')
cy.get('[data-cy="select-localidad"]').click()
cy.get('[data-cy="select-localidad"]').type('Agua de Oro{enter}')
cy.wait(2000)

//Metodo para seleccionar y escribir directamente la fecha
cy.contains('dd').type('10')
cy.contains('mm').type('07')
cy.contains('aaaa').type('1990')

//correo y clave
    cy.get('[data-cy="input-email"]').type('fwadfawg@gmail.com')
    cy.get('[data-cy="input-confirmar-email"]').type('fwadfawg@gmail.com')
    cy.get('[data-cy="input-password"]').type('Cotraseña12')
    cy.get('[data-cy="input-repetir-password"]').type('Cotraseña12')

    cy.get('[data-cy="btn-registrarse"]').click()

    // caso positivo - se registro el usuario con exito

})


})