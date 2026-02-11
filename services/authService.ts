
/**
 * NEON_OS Authentication Engine
 * Optimized for cinematic performance and reliability.
 */

const KEY_SEQUENCE = "volk";

let attempts = 0;
let lastAttemptTime = 0;

export const validateAccessKey = async (key: string): Promise<{ success: boolean; message: string }> => {
  const now = Date.now();
  const normalizedKey = key.trim().toLowerCase();

  // Rate limiting simulation (3 attempts per minute)
  if (attempts >= 5 && now - lastAttemptTime < 30000) {
    const timeLeft = Math.ceil((30000 - (now - lastAttemptTime)) / 1000);
    return { 
      success: false, 
      message: `SECURITY_LOCK_ACTIVE. RETRY_IN: ${timeLeft}s` 
    };
  }

  // Cinematic delay for "hacker" feel
  const delay = 800 + Math.random() * 1200;
  await new Promise(resolve => setTimeout(resolve, delay));

  if (normalizedKey === KEY_SEQUENCE) {
    attempts = 0;
    return { 
      success: true, 
      message: "ACCESS_GRANTED: SECURE_CORE_UPLINK_ESTABLISHED" 
    };
  } else {
    attempts++;
    lastAttemptTime = now;
    return { 
      success: false, 
      message: "ACCESS_DENIED: INVALID_SEQUENCE. ATTEMPT_LOGGED" 
    };
  }
};
