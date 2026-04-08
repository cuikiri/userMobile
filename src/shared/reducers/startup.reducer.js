import { createAction } from '@reduxjs/toolkit';

/* ------------- Types and Action Creators ------------- */

// Isso cria uma action com a type 'startup/startup'
export const startup = createAction('startup');

// Para manter a compatibilidade com seus nomes antigos de exportação:
export const StartupTypes = {
  STARTUP: startup.type,
};

export default {
  startup,
};

