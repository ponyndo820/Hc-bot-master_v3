import chalk from 'chalk';
import { execSync } from 'child_process';

function assertInstalled( cmd, name, code) {
  try {
    execSync(cmd, {stdio: 'ignore'});
  } catch (e) {
    console.error(chalk.redBright(`❌ ${name} Belum terpasang atau tidak ada di PATH.`) + `\nSilahkan install terlebih dahulu dan jalankan script nya lagi.\n`);
    process.exit(code);
  }
}

export {
  assertInstalled
}