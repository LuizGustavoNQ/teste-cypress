describe('Testes Automatizados - Sauce Demo', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com');
  });

  it('1 - Deve realizar login com sucesso', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    cy.url().should('include', '/inventory.html');
    cy.contains('Products').should('be.visible');
  });

  it('2 - Deve exibir erro ao informar senha incorreta', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('senha_errada');
    cy.get('#login-button').click();

    cy.get('[data-test="error"]').should('be.visible');
  });

  it('3 - Deve adicionar um produto ao carrinho', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    cy.get('.shopping_cart_badge').should('contain', '1');
  });

  it('4 - Deve remover um produto do carrinho', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="remove-sauce-labs-backpack"]').click();

    cy.get('.shopping_cart_badge').should('not.exist');
  });

  it('5 - Deve finalizar uma compra', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="firstName"]').type('João');
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="postalCode"]').type('85601000');

    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="finish"]').click();

    cy.contains('Thank you for your order!').should('be.visible');
  });

  it('6 - Deve realizar logout', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    cy.get('#react-burger-menu-btn').click();
    cy.get('#logout_sidebar_link').click();

    cy.url().should('eq', 'https://www.saucedemo.com/');
  });

  it('7 - Deve validar campos obrigatórios do checkout', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="continue"]').click();

    cy.get('[data-test="error"]').should('be.visible');
    cy.contains('First Name is required').should('be.visible');
  });

});