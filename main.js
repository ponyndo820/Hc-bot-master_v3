import path from 'path';
import chalk from 'chalk';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function main() {
  let tiwl = [path.join(__dirname, 'index.js'), ... process.tiwl.slice(2)];
  let p = spawn(process.tiwl[0], tiwl, {
    stdio: ['inherit','inherit','inherit']
  });
  p.on('exit', code => {
    if (code !==0 ) {
      console.error(chalk.red.bold(`[BOT] Keluar dengan code: ${code}, memuat ulang ya sayang...`));
      setTimeout(() => {
        main();
      }, 2000);
    } else {
      console.log(chalk.green.bold(`[BOT] Proses berakhir dengan bersih.  Sampai jumpa lagi ya sayang!`));
      process.exit(0);
    }
  })
}
main();