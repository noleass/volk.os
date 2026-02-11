
import { Language, Timezone } from './types';

export const COLORS = {
  BG: '#000000',
  PRIMARY: '#00FF66',
  GLOW: '#00FF00',
  TERMINAL: '#0A0A0A',
  ERROR: '#FF0033',
  AMBER: '#FFB000',
  CYAN: '#00F0FF'
};

export interface YTChannel {
  id: string;
  name: string;
  videoId: string;
  desc: string;
}

export const YT_CHANNELS: YTChannel[] = [
  {
    id: 'CH_01',
    name: 'SYNTH_WAVE_FREE',
    videoId: '4xDzrJKXOOY',
    desc: 'Neural focus for long-range decryption'
  },
  {
    id: 'CH_02',
    name: 'CYBER_AMBIENT_OS',
    videoId: 'f02mOEt11OQ',
    desc: 'Stealth-mode atmospheric resonance'
  },
  {
    id: 'CH_03',
    name: 'LOFI_HACKER_SAFE',
    videoId: 'bmVKaAV_7-M',
    desc: 'Calibrated for social engineering tasks'
  }
];

export const TIMEZONES: Record<Timezone, string> = {
  UTC: 'UTC',
  EST: 'America/New_York',
  GMT: 'Europe/London',
  CET: 'Europe/Madrid',
  JST: 'Asia/Tokyo'
};

export const COUNTRY_TO_TZ: Record<string, Timezone> = {
  'spain': 'CET',
  'españa': 'CET',
  'espana': 'CET',
  'uk': 'GMT',
  'united kingdom': 'GMT',
  'reino unido': 'GMT',
  'usa': 'EST',
  'eeuu': 'EST',
  'japan': 'JST',
  'japón': 'JST',
  'japon': 'JST',
  'global': 'UTC',
  'universal': 'UTC'
};

const SHARED_TOOLS = [
  {
    category: "RECON & DEFENSE",
    items: [
      { name: "OSINT Framework", url: "https://osintframework.com/", desc: "Directory of open-source intelligence tools." },
      { name: "Shodan", url: "https://www.shodan.io/", desc: "Search engine for internet-connected devices." },
      { name: "DNSDumpster", url: "https://dnsdumpster.com/", desc: "Domain research and DNS mapping tool." },
      { name: "Censys", url: "https://censys.io/", desc: "Global internet infrastructure visibility." },
      { name: "Talos Intelligence", url: "https://talosintelligence.com/", desc: "Cisco threat intelligence and IP reputation." }
    ]
  },
  {
    category: "PRIVACY & IDENTITY",
    items: [
      { name: "HaveIBeenPwned", url: "https://haveibeenpwned.com/", desc: "Check if your email is in a data breach." },
      { name: "Bitwarden", url: "https://bitwarden.com/", desc: "Open-source password management." },
      { name: "Privacy Badger", url: "https://privacybadger.org/", desc: "EFF tool to block invisible trackers." },
      { name: "DuckDuckGo", url: "https://duckduckgo.com/", desc: "Private search engine with no tracking." },
      { name: "ProtonMail", url: "https://proton.me/", desc: "Secure, encrypted email based in Switzerland." }
    ]
  },
  {
    category: "ANALYSIS & SANDBOX",
    items: [
      { name: "VirusTotal", url: "https://www.virustotal.com/", desc: "Analyze suspicious files and URLs (Google)." },
      { name: "CyberChef", url: "https://gchq.github.io/CyberChef/", desc: "The Swiss Army Knife of data tools (GCHQ)." },
      { name: "URLScan.io", url: "https://urlscan.io/", desc: "A sandbox for analyzing website requests." },
      { name: "Hybrid Analysis", url: "https://www.hybrid-analysis.com/", desc: "Free malware analysis service." },
      { name: "Any.Run", url: "https://any.run/", desc: "Interactive online malware analysis." }
    ]
  },
  {
    category: "NETWORK & LEARNING",
    items: [
      { name: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", desc: "Standard for web application security." },
      { name: "MITRE ATT&CK", url: "https://attack.mitre.org/", desc: "Knowledge base of adversary tactics." },
      { name: "NIST Framework", url: "https://www.nist.gov/cyberframework", desc: "Guidelines for cybersecurity risk." },
      { name: "Exploit-DB", url: "https://www.exploit-db.com/", desc: "Archive of exploits for security research." },
      { name: "TryHackMe", url: "https://tryhackme.com/", desc: "Legal hands-on cybersecurity training." }
    ]
  }
];

export const LOCALES: Record<Language, any> = {
  en: {
    help: `
VOLK_OS OPERATIONAL MANUAL
=====================================
core            - DEPLOY DASHBOARD (Visual Interface)
music <query>   - Open YouTube search in a new tab
ai <query>      - Ask the AI Assistant for technical help
time <country>  - Sync clock to country (e.g., time spain)
lang <en|es>    - Switch system language
status          - Check system health
clear           - Flush terminal
logout          - Terminate session
    `,
    ai_desc: "NEURAL_CORE: I am an advanced AI specialized in cybersecurity. Ask me anything technical.",
    boot: [
      "LOADING_VIRTUAL_MACHINE_MONITOR...",
      "ATTACHING_DEBUGGER...",
      "DECRYPTING_ROOT_FILESYSTEM...",
      "INITIALIZING_GHOST_DECK...",
      "SYSTEM_STABLE: READY"
    ],
    hub_title: "SECURITY_RESOURCES_HUB",
    hub_subtitle: "Professional tools for authorized research and protection",
    hub_footer_text: "All tools are linked for educational purposes only. Volk Security promotes ethical cybersecurity practices.",
    hub_disclaimer: "LEGAL NOTICE: VOLK_OS is not responsible for any misuse of these tools. Use at your own risk for legal and authorized activities only.",
    tools: SHARED_TOOLS
  },
  es: {
    help: `
MANUAL OPERATIVO VOLK_OS
=====================================
core            - DESPLEGAR PANEL (Interfaz Visual)
music <texto>   - Abrir búsqueda en YouTube (Nueva Pestaña)
ai <pregunta>   - Consulta al Asistente IA sobre tecnología
time <pais>     - Sincronizar hora por país (ej: time spain)
lang <en|es>    - Cambiar idioma del sistema
status          - Estado del sistema
clear           - Limpiar terminal
logout          - Cerrar sesión
    `,
    ai_desc: "NUCLEO_NEURAL: Soy una IA avanzada especializada en ciberseguridad. Pregúntame cualquier duda técnica.",
    boot: [
      "CARGANDO_MONITOR_VIRTUAL...",
      "CONECTANDO_DEPURADOR...",
      "DESCRIPTANDO_SISTEMA...",
      "INICIALIZANDO_GHOST_DECK...",
      "SISTEMA_ESTABLE: LISTO"
    ],
    hub_title: "CENTRO_DE_RECURSOS",
    hub_subtitle: "Herramientas profesionales para investigación y protección autorizada",
    hub_footer_text: "Todas las herramientas son para fines educativos y defensivos autorizados. Volk Security promueve únicamente prácticas éticas.",
    hub_disclaimer: "AVISO LEGAL: VOLK_OS no se hace responsable del uso indebido de estas herramientas. Uso bajo su propio riesgo para fines educativos y defensivos autorizados.",
    tools: SHARED_TOOLS.map(cat => ({
      ...cat,
      category: cat.category === "RECON & DEFENSE" ? "RECONOCIMIENTO Y DEFENSA" :
                cat.category === "PRIVACY & IDENTITY" ? "PRIVACIDAD E IDENTIDAD" :
                cat.category === "ANALYSIS & SANDBOX" ? "ANÁLISIS Y SANDBOX" : "REDES Y APRENDIZAJE"
    }))
  }
};

export const HACKER_FACE = `
          .                                            .
        .n                 .                 .         n.
  .   .dP                  dP dP                  9b   9b.    .
 4    qXb         .       dX dX       .         dXp   tXp     t
 dXb  9Xb       .dXb    __ dX dX __    dXb.       dXP   dXP  .Xb
 9dXb  9Xb     .dXP     9Xb dX dX dXP     9Xb.     dXP   dXP .dXP
  9Xb.  9Xb   .dXP       9Xb dX dX dXP       9Xb.   dXP   dXP .dXP
   9Xb.  9Xb .dXP        9Xb dX dX dXP        9Xb. dXP   dXP .dXP
    9Xb.  9Xb dXP         9Xb dX dX dXP         9Xb dXP   dXP .dXP
     9Xb.  9Xb dX          9Xb dX dX dXP          9Xb dX   dX .dXP
`;

export const BIOS_LOGS = [
  { text: "POST_EXECUTION: CPU_INTEL_GHOST_X64 @ 4.2GHZ [OK]", color: "text-[#00FF66]/60" },
  { text: "MEM_TEST: 64GB_ECC_RAM_CHECK [PASSED]", color: "text-[#00FF66]/60" },
  { text: "IO_BRIDGE: 0xCF8/0xCFC CONFIG_SPACE_ACCESS [GRANTED]", color: "text-[#00FF66]/60" },
  { text: "WARNING: FIRMWARE_INTEGRITY_COMPROMISED", color: "text-amber-500 font-bold" },
  { text: "CRITICAL: KERNEL_SIGNATURE_MISMATCH_DETECTED", color: "text-red-500 font-bold" },
  { text: "EXPLOITING_ACPI_TABLE_OVERFLOW... 0x004F22", color: "text-cyan-400" },
  { text: "BYPASSING_SECURE_BOOT_v2.1 [SUCCESS]", color: "text-[#00FF66]" },
  { text: "UPLINK_SYNCHRONIZATION: ESTABLISHED", color: "text-[#00FF66]" }
];
