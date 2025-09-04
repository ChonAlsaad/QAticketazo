# 🎫 Automatización de Registro - Ticketazo

## 📋 Descripción

Proyecto de pruebas E2E para automatizar el registro de usuario en Ticketazo usando Cypress y Page Object Model.

## 🚀 Instalación

```bash
npm install
npx cypress install
```

## 🧪 Pruebas Implementadas

### ✅ Caso Positivo

- **Registro exitoso**: Todos los campos llenos correctamente

### ❌ Casos Negativos

- **Confirmar Email coincide**: jouni.alsaad@example.com y jouni-alsaad@example.com
- **Teléfono vacío**: Campo teléfono sin completar

## �� Ejecución

```bash
# Todas las pruebas
npm run test

# Solo positivos
npm run cy:run:positive

# Solo negativos
npm run cy:run:negative

# Modo interactivo
npm run cy:open
```

## ��️ Tecnologías

- **Cypress**: Framework de testing E2E
- **Page Object Model**: Patrón de diseño
- **JavaScript**: Lenguaje de programación

## 📊 Datos de Prueba

- **Usuario válido**: Datos completos y correctos
- **Mail no coincide en campo de "confirmar mail"**: Formato con puntos
- **Teléfono vacío**: Campo sin completar

## �� Configuración

- **URL**: https://ticketazo.com.ar/auth/registerUser
- **Timeout**: 10s comandos, 30s carga de página

## 🤝 Contribución

Para contribuir al proyecto:

1. Fork el repositorio
2. Crear una rama para tu feature
3. Implementar las pruebas
4. Ejecutar todas las pruebas
5. Crear un Pull Request

## 📞 Soporte

Para dudas o problemas:

- Revisar la documentación de Cypress
- Verificar la configuración del proyecto

---

**¡Happy Testing! 🎉**
