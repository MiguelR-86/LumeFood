
describe('LumeFood Register', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/register')
    
  })


  it('Cadastrar novo usuario', () => {
    cy.intercept('GET', '/api/auth/session').as('carregandoSessao')
    cy.get("[data-testid='register-input-name']").type('Teste01')
    cy.get("[data-testid='register-input-email']").type('teste01@miguel.com')
    cy.get("[data-testid='register-input-password']").type('123456')
    cy.get("[data-testid='register-button-submit']").click()

  })
  it.only('usuario ja cadastrado verificar mensagem', () => {
    cy.intercept('GET', '/api/auth/session').as('carregandoSessao')
    cy.get("[data-testid='register-input-name']").type('Teste01')
    cy.get("[data-testid='register-input-email']").type('teste01@miguel.com')
    cy.get("[data-testid='register-input-password']").type('123456')
    
    cy.get("[data-testid='register-button-submit']").click()
    cy.get("[data-type='error'] [data-content='']").contains('Email já cadastrado').should('be.visible')
  })

  it('Testa Mensagem de todos Campos Vazios', () =>{
    cy.get("[data-testid='register-button-submit']").click()
    cy.get("[data-testid='register-input-name']").invoke('prop', 'validationMessage').should('equal', 'Preencha este campo.')
    cy.get("[data-testid='register-input-name']").type('Teste01')

    cy.get("[data-testid='register-button-submit']").click()
    cy.get("[data-testid='register-input-email']").invoke('prop', 'validationMessage').should('equal', 'Preencha este campo.')
    cy.get("[data-testid='register-input-email']").type('teste01@miguel.com')

    cy.get("[data-testid='register-button-submit']").click()
    cy.get("[data-testid='register-input-password']").invoke('prop', 'validationMessage').should('equal', 'Preencha este campo.')
  

  })
  it('testa campo nome não preenchido', () =>{
    cy.get("[data-testid='register-input-email']").type('teste01@miguel.com')
    cy.get("[data-testid='register-input-password']").type('123456')
    cy.get("[data-testid='register-button-submit']").click()
    cy.get("[data-testid='register-input-name']").invoke('prop', 'validationMessage').should('equal', 'Preencha este campo.')

  })


})