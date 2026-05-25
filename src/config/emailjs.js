// ============================================================
// CONFIGURACIÓN DE EMAILJS
// ============================================================
// Para activar el formulario de contacto:
//
// 1. Ve a https://www.emailjs.com/ y crea una cuenta GRATIS
// 2. En "Email Services" → "Add New Service" → elige Gmail
//    → Conecta tu cuenta j.vegasromero.2004@gmail.com
//    → Copia el SERVICE_ID que te da y pégalo abajo
//
// 3. En "Email Templates" → "Create New Template"
//    Pon este contenido en el template:
//    ----------------------------------
//    De: {{from_name}} ({{from_email}})
//    Mensaje: {{message}}
//    ----------------------------------
//    → Guarda y copia el TEMPLATE_ID
//
// 4. En "Account" → "General" → copia tu PUBLIC KEY
//
// 5. Sustituye los valores de abajo y ¡listo!
// ============================================================

export const EMAILJS_CONFIG = {
  SERVICE_ID: "service_txb5g8j",     
  TEMPLATE_ID: "template_4vuiz7i", // <--- Pega aquí el correcto
  PUBLIC_KEY: "UKwVxdbNDp5FZdtT8",     
  TO_EMAIL: "j.vegasromero.2004@gmail.com",
};
