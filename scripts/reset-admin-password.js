import { stdin, stdout } from 'node:process';
import { pool } from '../src/config/db.js';
import { findCredentialsByEmail, updatePassword } from '../src/models/user-model.js';
import { hashPassword } from '../src/utils/password.js';

const ADMIN_EMAIL = 'admin@keepimov.dev';

function readHidden(prompt) {
  if (!stdin.isTTY || typeof stdin.setRawMode !== 'function') {
    throw new Error('Execute este comando em um terminal interativo.');
  }

  return new Promise((resolve, reject) => {
    const bytes = [];

    stdout.write(prompt);
    stdin.setRawMode(true);
    stdin.resume();

    const cleanup = () => {
      stdin.removeListener('data', onData);
      stdin.setRawMode(false);
      stdout.write('\n');
    };

    const onData = (chunk) => {
      for (const byte of chunk) {
        if (byte === 3) {
          cleanup();
          reject(new Error('Operação cancelada.'));
          return;
        }
        if (byte === 13 || byte === 10) {
          cleanup();
          resolve(Buffer.from(bytes).toString('utf8'));
          return;
        }
        if (byte === 127 || byte === 8) {
          let last = bytes.length - 1;
          while (last > 0 && (bytes[last] & 0xc0) === 0x80) last -= 1;
          if (last >= 0) bytes.splice(last);
        } else if (byte >= 32) {
          bytes.push(byte);
        }
      }
    };

    stdin.on('data', onData);
  });
}

async function main() {
  const user = await findCredentialsByEmail(ADMIN_EMAIL);
  if (!user || user.role !== 'admin') {
    throw new Error(`Conta admin não encontrada: ${ADMIN_EMAIL}`);
  }

  const password = await readHidden(`Nova senha para ${ADMIN_EMAIL}: `);
  if (password.length < 6 || Buffer.byteLength(password, 'utf8') > 72) {
    throw new Error('A senha deve ter pelo menos 6 caracteres e no máximo 72 bytes.');
  }

  const confirmation = await readHidden('Confirme a nova senha: ');
  if (password !== confirmation) {
    throw new Error('As senhas não coincidem.');
  }

  await updatePassword(user.id, await hashPassword(password));
  console.log(`Senha de ${ADMIN_EMAIL} atualizada com sucesso.`);
}

try {
  await main();
} catch (error) {
  console.error(`Não foi possível redefinir a senha: ${error.message}`);
  process.exitCode = 1;
} finally {
  await pool.end();
}
