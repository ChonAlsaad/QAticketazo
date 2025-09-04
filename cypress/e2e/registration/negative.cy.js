import RegisterPage from "../../pages/RegisterPage.js";

describe("Registro de Usuario - Caso Negativo", () => {
  let registerPage;
  let testData;

  beforeEach(() => {
    registerPage = new RegisterPage();
    cy.fixture("testData").then((data) => {
      testData = data;
    });
  });

  it("No debería permitir el registro con email inválido", () => {
    registerPage.visit().verifyPageLoaded();
    registerPage.fillRegistrationForm(testData.invalidUsers.invalidMail);
    registerPage.clickRegisterButton();
    cy.contains(testData.testMessages.invalidDNI).should("be.visible");
  });

  it("No debería permitir el registro con teléfono vacío", () => {
    registerPage.visit().verifyPageLoaded();
    registerPage.fillRegistrationForm(testData.invalidUsers.emptyPhone);
    registerPage.clickRegisterButton();
    cy.contains(testData.testMessages.requiredPhone).should("be.visible");
  });
});
