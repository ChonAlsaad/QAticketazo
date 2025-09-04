class RegisterPage {
  elements = {
    firstNameInput: '[data-cy="input-nombres"]',
    lastNameInput: '[data-cy="input-apellido"]',
    phoneInput: '[data-cy="input-telefono"]',
    dniInput: '[data-cy="input-dni"]',
    provinceSelect: '[data-cy="select-provincia"]',
    citySelect: '[data-cy="select-localidad"]',
    birthDateInput: '[data-cy="input-fecha-nacimiento"]',
    emailInput: '[data-cy="input-email"]',
    confirmEmailInput: '[data-cy="input-confirmar-email"]',
    passwordInput: '[data-cy="input-password"]',
    confirmPasswordInput: '[data-cy="input-repetir-password"]',
    registerButton: '[data-cy="btn-registrarse"]',
    errorMessages: ".error, .alert, .message",
  };

  visit() {
    cy.visit("/auth/registerUser");
    cy.wait(2000);
    return this;
  }

  verifyPageLoaded() {
    cy.get("body").should("be.visible");
    return this;
  }

  fillFirstName(firstName) {
    cy.get(this.elements.firstNameInput).clear().type(firstName);
    return this;
  }

  fillLastName(lastName) {
    cy.get(this.elements.lastNameInput).clear().type(lastName);
    return this;
  }

  fillEmail(email) {
    cy.get(this.elements.emailInput).clear().type(email);
    return this;
  }

  fillPassword(password) {
    cy.get(this.elements.passwordInput).clear().type(password);
    return this;
  }

  fillConfirmPassword(password) {
    cy.get(this.elements.confirmPasswordInput).clear().type(password);
    return this;
  }

  fillPhone(phone) {
    cy.get(this.elements.phoneInput).clear().type(phone);
    return this;
  }

  fillDNI(dni) {
    cy.get(this.elements.dniInput).clear().type(dni);
    return this;
  }

  fillProvince(province) {
    cy.get(this.elements.provinceSelect).click();
    cy.get(this.elements.provinceSelect).type(province);
    cy.contains(province).click();
    return this;
  }

  fillCity(city) {
    cy.get(this.elements.citySelect).click();
    cy.get(this.elements.citySelect).type(city);
    cy.contains(city).click();
    return this;
  }

  fillBirthDate(date) {
    cy.get(this.elements.birthDateInput).click();
    cy.wait(1000);
    const [year, month, day] = date.split("-");
    cy.get(this.elements.birthDateInput).find('[data-type="day"]').click();
    cy.get(this.elements.birthDateInput).find('[data-type="day"]').type(day);
    cy.get(this.elements.birthDateInput).find('[data-type="month"]').click();
    cy.get(this.elements.birthDateInput)
      .find('[data-type="month"]')
      .type(month);
    cy.get(this.elements.birthDateInput).find('[data-type="year"]').click();
    cy.get(this.elements.birthDateInput).find('[data-type="year"]').type(year);
    return this;
  }

  fillConfirmEmail(email) {
    cy.get(this.elements.confirmEmailInput).clear().type(email);
    return this;
  }

  fillRegistrationForm(userData) {
    if (userData.firstName) this.fillFirstName(userData.firstName);
    if (userData.lastName) this.fillLastName(userData.lastName);
    if (userData.phone) this.fillPhone(userData.phone);
    if (userData.dni) this.fillDNI(userData.dni);
    if (userData.province) this.fillProvince(userData.province);
    if (userData.city) this.fillCity(userData.city);
    if (userData.birthDate) this.fillBirthDate(userData.birthDate);
    if (userData.email) this.fillEmail(userData.email);
    if (userData.confirmEmail) this.fillConfirmEmail(userData.confirmEmail);
    if (userData.password) this.fillPassword(userData.password);
    if (userData.confirmPassword)
      this.fillConfirmPassword(userData.confirmPassword);
    return this;
  }

  clickRegisterButton() {
    cy.get(this.elements.registerButton).click();
    return this;
  }

  verifyErrorMessage(expectedMessage) {
    cy.get(this.elements.errorMessages).should("contain", expectedMessage);
    return this;
  }

  verifyNoErrors() {
    cy.get(this.elements.errorMessages).should("not.exist");
    return this;
  }
}

export default RegisterPage;
