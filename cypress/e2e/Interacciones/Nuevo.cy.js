describe('happypath-Direccion a UI',{testIsolation : false},() => { //mantiene los estados sino lo coloco me tira un 

   /*beforeEach(() => {
        cy.visit('https://endearing-lollipop-19f16d.netlify.app/')

    })
//beforeEach se utiliza para hacer algo siempre, y antes de cada it */

it ('Datos sin aceptar', () => {
cy.visit('https://endearing-lollipop-19f16d.netlify.app/')
cy.get('[data-cy="nav-interacciones-ui"]').click()
const email = 'miemail@gmail.com'
const password = '123456'
cy.login(email,password)
/*cy.get('[data-cy="nav-interacciones-ui"]').type('cualquiera@gmail.com')
cy.get('[data-cy="email-input"]').type('cualquiera@gmail.com') //ejemplo trallendo desde cypress seleccionado el input
cy.get('#username').type('Melina') //ejemplo trallendo con id
cy.get('input[type="password"]').eq(0).type('contraseña')
cy.get('input[type="password"]').eq(1).type('contraseña')
//cy.get('.shadow-sm').eq(3).type('contraseña') */ //ejemplo trallendo con la clase pero no es conveniente por si se cambia el formato
cy.get('[data-cy="role-select"]').select('Manager')
cy.contains('sms').click()
cy.get('[data-cy="interaction-form"] > :nth-child(6)').contains('push').click()
cy.contains('accept').click()
cy.get('[data-cy="submit-button"]').should('be.enabled')
cy.get('[data-cy="submit-button"]').click()
//cy.get('[data-cy="terms-error"]').should('be.visible')
//cy.wait(10000) //tiempo de espera
    })



it('Validar el submit', () => {
cy.get('.text-green-700', { timeout: 1000000 }).contains('Form submitted successfully!').should('be.visible')

})

}) 

