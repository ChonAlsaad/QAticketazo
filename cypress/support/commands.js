Cypress.Commands.add("generateUniqueEmail", () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `testuser${timestamp}${random}@example.com`;
});

Cypress.Commands.add("waitForPageLoad", () => {
  cy.get("body").should("be.visible");
  cy.wait(1000);
});
