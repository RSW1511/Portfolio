/*
 * Validates the conversation sent by the browser. The client is untrusted, so
 * we accept only plain text turns, cap their size and count, and make sure the
 * history alternates user/assistant and ends with a user turn.
 */
export const MAX_TURNS = 16;
export const MAX_CHARS_PER_TURN = 1500;

export function sanitizeMessages(input) {
  if (!Array.isArray(input)) return null;
  let msgs = input
    .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map(m => ({role: m.role, content: m.content.trim().slice(0, MAX_CHARS_PER_TURN)}))
    .filter(m => m.content.length > 0);

  // Collapse consecutive same-role turns so roles strictly alternate.
  msgs = msgs.reduce((out, m) => {
    const last = out[out.length - 1];
    if (last && last.role === m.role) last.content = `${last.content}\n\n${m.content}`.slice(0, MAX_CHARS_PER_TURN);
    else out.push({...m});
    return out;
  }, []);

  msgs = msgs.slice(-MAX_TURNS);
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null;
  return msgs;
}

export const totalChars = msgs => msgs.reduce((n, m) => n + m.content.length, 0);
