
/**
 * VOLK_OS LOCAL NEURAL CORE (HEURISTIC SIMULATION)
 * This module replaces external API calls with local pattern-matching
 * to ensure 0 cost, 0 latency, and 100% privacy.
 */

const RESPONSES = [
  "UPLINK_STABLE: Analysis indicates a potential vulnerability in the sub-sector 7.",
  "DATA_QUERY: Information regarding the specified protocol is currently classified.",
  "NEURAL_LINK: Pattern recognition suggests a high probability of success for this operation.",
  "SYSTEM_ADVICE: Maintain stealth mode. Passive monitoring is recommended.",
  "THREAT_ASSESSMENT: No immediate external threats detected in this node.",
  "RECON_LOG: Scanners show several open ports in the nearby mesh network.",
  "CORE_LOGIC: To optimize encryption, I recommend rotating keys every 4096 cycles.",
  "ENCRYPTION_STATUS: Your current session is protected by a rotating ghost-tunnel.",
  "KERNEL_NOTICE: Neural sync is at 99.4%. Response time is optimal.",
  "TECH_INTEL: The target architecture appears to be running an outdated V-Monitor."
];

const KEYWORD_MAP: Record<string, string> = {
  "hack": "NEURAL_ADVICE: Authorization is required for active exploitation. Stick to OSINT protocols.",
  "security": "RECON_INFO: Security is a process, not a state. Ensure your local sandbox is isolated.",
  "password": "CYPHER_WARN: Avoid common dictionary patterns. Use entropy-based generators.",
  "volk": "SYSTEM_ID: VOLK_OS is the ultimate interface for the modern digital ghost.",
  "identity": "IDENTITY_CHECK: Biometric patterns verified. Your digital signature is unique.",
  "network": "NET_SCAN: Visualizing global traffic... Multiple encrypted bridges detected.",
  "gemini": "LEGACY_DATA: The Gemini protocols have been superseded by the local Neural Core.",
  "ai": "SELF_AWARE: I am a heuristic simulation designed for technical assistance and system stability."
};

/**
 * Simulates an AI response locally.
 */
export const queryNeuralCore = async (prompt: string): Promise<string> => {
  const input = prompt.toLowerCase();
  
  // Cinematic processing delay
  const delay = 400 + Math.random() * 800;
  await new Promise(resolve => setTimeout(resolve, delay));

  // Check for keywords
  for (const [key, value] of Object.entries(KEYWORD_MAP)) {
    if (input.includes(key)) {
      return value;
    }
  }

  // Return a random technical response if no keyword is found
  const randomRes = RESPONSES[Math.floor(Math.random() * RESPONSES.length)];
  return randomRes;
};
