
describe('LumeFood Login', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/login')

  })

  it('Login com Sucesso', () => {
    cy.get("[type='email']").type('joao@lumefood.com')
    cy.get("[type='password']").type('senha123')
    cy.get("[type='submit']").click()
    cy.get("[data-type='success']").contains('Login realizado com sucesso!').should('be.visible')
    cy.get("[data-testid='header-link-home']").contains('Início').should('be.visible')

  })

  it('Teste Email incorreto', () => {
    cy.get("[type='email']").type('jjoao@lumefood.com')
    cy.get("[type='password']").type('senha123')
    cy.get("[type='submit']").click()
    cy.get("[data-type='error']").contains('Email ou senha incorretos. Tente novamente.').should('be.visible')

  })

  it('Teste senha incorreta', () => {
    cy.get("[type='email']").type('joao@lumefood.com')
    cy.get("[type='password']").type('senha1233')
    cy.get("[type='submit']").click()
    cy.get("[data-type='error']").contains('Email ou senha incorretos. Tente novamente.').should('be.visible')

  })

  it('Teste Campo Email Vazio', () => {
    
    cy.get("[type='password']").type('senha123')
    cy.get("[type='submit']").click()
    cy.get("[type='email']").invoke('prop', 'validationMessage').should('equal', 'Preencha este campo.')

  })

  it('Teste Campo Senha Vazio', () => {
    cy.get("[type='email']").type('joao@lumefood.com')
    cy.get("[type='submit']").click()
    cy.get("[type='password']").invoke('prop', 'validationMessage').should('equal', 'Preencha este campo.')

  })

  it('Teste redirecionamento Botao Cadastre-se', () => {
    cy.get("[data-testid='login-link-register']").click()
    cy.location('pathname').should('eq', '/register')
  })

})