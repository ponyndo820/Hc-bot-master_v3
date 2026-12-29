import fs from 'fs';
import os from 'os';
import pino from 'pino';
import path from 'path';
import chalk from 'chalk';
import readline from 'readline';
import qrcode from 'qrcode-terminal';
import { assertInstalled } from './lib/function.js'
import makeWaSocket, { useMultiFileAuthState, fetchLatestBaileysVersion, makeCacheableSignalKeyStore, Browsers, DisconnectReason, downloadMediaMessage } from '@whiskeysockets/baileys';

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const question = (text) => new Promise((resolve) => rl.question(text, resolve));
const simpleStore = {
  messages: {},
  bind(ev) {
    ev.on('messages.upsert', ({ messages }) => {
      for (const msg of messages) {
        const jid = msg.key.remotejid;
        if (!this.messages[jid]) {
          this.messages[jid] = { array: [] };
        }
        const chatStore = this.messages[jid];
        if (!chatStore.array.some(m => m.key.id === msg.key.id)) {
          chatStore.array.push(msg);
         if (chatStore.array.length > 100) chatStore.array.shift();
        }
      }
    });
  }
};

const store = simpleStore;
global.store = store;


function displaySystemInfo() {
  assertInstalled(process.platform === 'win32' ? 'where ffmpeg' : 'command -v ffmpeg', 'FFmpeg', 0);
  
  console.log(chalk.red.bold(`
    ██╗  ██╗ ██████╗          ██████╗  ██████╗ ████████╗
    ██║  ██║██╔════╝          ██╔══██╗██╔═══██╗╚══██╔══╝
    ███████║██║     ████████╗ ██████╔╝██║   ██║   ██║   
    ██╔══██║██║     ╚═══════╝ ██╔══██╗██║   ██║   ██║   
    ██║  ██║╚██████╗          ██████╔╝╚██████╔╝   ██║   
    ╚═╝  ╚═╝ ╚═════╝          ╚═════╝  ╚═════╝    ╚═╝   
    ┌──────────────────────────────────────────────────┐
    │                By Heart candy                    │
    │          <<<<<<<<<<--- V3 --->>>>>>>>>>          │
    └──────────────────────────────────────────────────┘
    `));
    console.log(chalk.greenBright('✅ Semua dependensi eksternal terpenuhi'));
    
    const MiB = (b) => (b / 1024 / 1024).toFixed(0);
    const baca = (file) => { try { return JSON.parse(fs.readFileSync(new URL(file, import.meta.url), 'utf8'));} catch { return {}; }};
    const user = (() => { try { return os.userInfo().username; } catch { return process.env.USER || process.env.USERNAME || 'unknown'; }})();
    const batasRam = (() => {
      for (const f of ['/sys/fs/cgroup/memory.max', '/sys/fd/cgroup/memory.limit_in_bytes']) {
        try { const v = Number(fs.readFileSync(f, 'utf8').trim()); if (v > 0 && v < os.totalmem()) return v; } catch {}
      }
      return null;
    })();
    const print = (label, value) => console.log(chalk.red.bold('║ ') + chalk.cyan(label.padEnd(15)) + value);
    console.log(chalk.red.bold(`╔═════[${chalk.cyan(user)}@${chalk.cyan(os.hostname())}]═════`));
    print('OS', `${os.platform()} ${os.release()} ${os.arch()}`);
    print('Uptime', `${Math.floor(os.uptime() / 3600)} h ${Math.floor((os.uptime() % 3600) / 60)} m`);
    print('Shell', process.env.SHELL || process.env.COMSPEC || 'unknown');
    print('CPU', os.cpus()[0]?.model.trim() || 'unknown');
    print('Memory', `${MiB(os.freemem())} MiB / ${MiB(os.totalmem())} MiB`);
    print('Bot RSS', `${MiB(process.memoryUsage().rss)} MiB` + (batasRam ? ` (batas container ${MiB(batasRam)} MiB)` : ''));
    print('Script version', `v${baca('./package.json').version || '?'}`);
    print('Node.js', process.version);
    print('Baileys', `v${baca('./node_modules/@whiskeysockets/baileys/package.json').version || '?'}`);
    print('Date & Time', new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta', hour12: false }));
    console.log(chalk.red.bold('╚' + '═'.repeat(30)));
}

async function startHcbot() {
  const dbConnector = dataBase(settings.tempatDB || 'database.json');
  const { state, saveCreds } = await useMultiFileAuthState(process.env.SESSION_DIR || 'Heart_candy');
  const { version } = await fetchLatestBaileysVersion();
  try {
    const loadData = await dbConnector.read();
    if (!loadData || Object.keys(loadData).length === 0) {
      global.db = {
        hit: {},
        set: {},
        cmd: {},
        game: {},
        sewa: [],
        store: {},
        users: {},
        groups: {},
        premium: [],
        database: {},
        ...(loadData || {}),
      };
      await dbConnector.write(global.db);
    } else {
      global.db = loadData;
    }
    global.loadMessage = function (remotejid, id) {
      const messages = store.messages?.[remotejid]?.array;
      if (!messages) return null;
      return messages.find(msg => msg?.key?.id === id) || null;
    };
    if (!global._dbInterval) {
      global._dbInterval = setInterval(async () => {
        if (global.db) await dbConnector.write(global.db);
      }, 30*1000);
    }
  } catch (e) {
    console.log(e);
    process.exit(1);
  }
}

displaySystemInfo();