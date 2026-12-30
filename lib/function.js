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

async function printMessageLog(hc, m){
  if (!m.message) return;
  const colors = {
    red: "\x1b[31m",
    cyan: "\x1b[36",
    reset: "\x1b[0m",
    blue: "\x1b[34m",
    green: "\x1b[32",
    purple: "\x1b[35m",
    yellow: "\x1b[33m",
  };
  const jid = m.key.remotejid;
  const isGroup = jid.endsWith('@g.us');
  const isNewsletter = jid.endsWith('@newsletter');
  let name = m.pushName || (m.key.fromMe ? 'Bot' : 'User');
  const senderjid = m.key.participant || jid;
  const senderNumber = senderjid.split('@')[0];
  let chatName = 'Privat Chat';
  if (isGroup) {
    try {
      const groupMeta = await store.groupMetadata(jid);
      chatName = groupMeta.subject || 'Group';
    } catch {
      chatName = 'Group Chat';
    }
  } else if (isNewsletter) {
    chatName = 'Newsletter';
  }
  const dateTime = getFormattedDete();
  const msgId = m.key.id;
  const text = getMessageText(m);
  console.log(` ${colors.cyan}[FROM] :${colors.reset} ${colors.yellow}${name}${colors.reset} ${colors.red}${senderNumber}${colors.reset} ${colors.yellow}${chatName}${colors.reset} ${colors.blue}(${jid})${colors.reset}`);
  console.log(` ${colors.green}[CHAT] : ${dateTime}${colors.reset} ${colors.purple}${msgId}${colors.reset}`);
  if (text) {
    console.log(` ${colors.cyan}${text}${colors.reset}`);
  }
}

/*const getRandomImage = async () => {
  try {
    const res = await getBuffer(`https://picsum.photos/800/600?random=${Math.floor(Math.random() * 10000)}`);
    return res;
  }
}*/

export {
  assertInstalled,
  printMessageLog
}