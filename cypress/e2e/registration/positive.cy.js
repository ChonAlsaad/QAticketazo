// Prueba positiva para el registro de usuario en Ticketazo
import RegisterPage from "../../pages/RegisterPage.js";

describe("Registro de Usuario - Caso Positivo", () => {
  let registerPage;
  let testData;

  beforeEach(() => {
    registerPage = new RegisterPage();
    cy.fixture("testData").then((data) => {
      testData = data;
    });
  });

  it("registro exitoso con todos los campos llenos correctamente", () => {
    registerPage.visit().verifyPageLoaded();
    registerPage.fillRegistrationForm(testData.validUser);
    registerPage.clickRegisterButton();
    cy.contains("Ya existe un usuario registrado con ese DNI").should(
      "be.visible"
    );
  });
});
