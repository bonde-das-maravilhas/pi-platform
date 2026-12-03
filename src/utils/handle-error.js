import { sendHtml } from './http.js';


const DATABASE_ERRORS = {
  ER_NO_REFERENCED_ROW_2: { status: 400, message: 'Registro relacionado não encontrado' },
  ER_ROW_IS_REFERENCED_2: { status: 409, message: 'Registro em uso, não pode ser excluído' },
  ER_DUP_ENTRY: { status: 409, message: 'Valor duplicado' },
};

export function handleError(response, error) {
  
  if (response.writableEnded) {
    return;
  }

  if (response.headersSent) {
    response.end();
    return;
  }

  const known = DATABASE_ERRORS[error.code];

  if (known) {
    return sendHtml(response, known.status, `<h1>${known.status} - ${known.message}</h1>`);
  }

  
  console.error(error);
  return sendHtml(response, 500, '<h1>500 - Erro interno do servidor</h1>');
}
