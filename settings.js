import fs from 'fs';
import chalk from 'chalk';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

const settings = {
  packname: 'ponyndo',
  author: 'Heart candy',
  botName: ['Hc-bot-master_v3'],
  ownerNumber: ['6285823709413'],
  
  pairing_code: true,
  timezone: 'Asia/jakarta',
  tempatDB: 'database.json',
  prefix: ['.',',',';','!','+'],
  tempatStore: 'baileys_store.json',
  secretBackupCmd: process.env.SECRET_BACKUP_CMD || '1ips',
  listv: ['•','●','■','✿','▲','➩','➢','➣','➤','✦','✧','△','❀','○','□','♤','♡','◇','♧','々','〆'],
  
   bypasslimit: [
    'menu', 'allmenu', 'botmenu', 'ownermenu', 'quotesmenu', 
    'toolsmenu', 'animemenu', 'downloadermenu', 'searchmenu', 
    'aimenu', 'randommenu', 'gamemenu', 'runtime', 'tes', 
    'bot', 'sc', 'script', 'donasi', 'donate', 'tagme', 
    'req', 'request', 'speedtest', 'speed', 'limit', 
    'balance', 'money', 'buylimit', 'shutdown', 'off', 
    'setgemini', 'setapikeygemini', 'tebakbom', 'totalfitur', 'fitur', 'afk', 'fisht'
  ],
}

settings.number_bot = ""

export default settings;