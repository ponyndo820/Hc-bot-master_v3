import fs from 'fs';
import os from 'os';
import pino from 'pino';
import path from 'path';
import chalk from 'chalk';
import readline from 'readline';
import qrcode from 'qrcode-terminal';
import { assertInstalled } from './lib/function.js'
import makeWaSocket, { useMultiFileAuthState, fetchLatestBaileysVersion, makeCacheableSignalKeyStore, Browsers, DisconnectReason, downloadMediaMessage } from '@whiskeysockets/baileys';


function displaySystemInfo() {
  assertInstalled(process.platform === 'win32' ? 'where ffmpeng' : 'command -v ffmpeng', 'FFmpeg', 0);
  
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
}


displaySystemInfo();