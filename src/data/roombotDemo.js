/**
 * Client-side simulation data and deterministic rule engine mirroring
 * github.com/AaroAarav/RoomBot:
 *   - backend/app/schemas.py          (Intent, BookingOption)
 *   - backend/app/config.py           (Settings)
 *   - backend/scripts/seed.py         (SEED_ROOMS, SEED_PEOPLE)
 *   - backend/app/core/timeparse.py   (resolve_and_validate)
 *   - backend/app/core/availability.py (overlaps, find_alternatives)
 *   - backend/app/core/booking_fsm.py (confirm_booking lock boundary)
 */

export const ROOMBOT_CONFIG = {
  timezone: 'Asia/Kolkata',
  workingHoursStart: '09:00',
  workingHoursEnd: '19:00',
  defaultDurationMin: 30,
  minDurationMin: 15,
  maxDurationMin: 120,
  maxAdvanceDays: 7,
  proposalTtlSec: 60,
  checkinGraceMin: 10,
  nowIso: '2026-12-21T11:15:00+05:30',
  nowDisplay: 'Mon, 11:15 AM IST',
  kioskRoomId: 'huddle-a',
};

export const SEED_ROOMS = [
  { id: 'huddle-a', name: 'Huddle A', capacity: 4 },
  { id: 'boardroom-b', name: 'Boardroom B', capacity: 8 },
  { id: 'studio-c', name: 'Studio C', capacity: 12 },
];

export const SEED_PEOPLE = [
  'Priya Sharma',
  'Priya Menon',
  'Rohan Verma',
  'Ananya Iyer',
  'Vikram Rao',
  'Arjun Nair',
];

export const SCRIPTED_BOOKINGS = [
  {
    id: 'bk_4102',
    room_id: 'huddle-a',
    room_name: 'Huddle A',
    booker_name: 'Priya Sharma',
    start_iso: '2026-12-21T14:00:00+05:30',
    end_iso: '2026-12-21T15:00:00+05:30',
    status: 'CONFIRMED',
  },
  {
    id: 'bk_4109',
    room_id: 'studio-c',
    room_name: 'Studio C',
    booker_name: 'Arjun Nair',
    start_iso: '2026-12-21T14:30:00+05:30',
    end_iso: '2026-12-21T15:30:00+05:30',
    status: 'CONFIRMED',
  },
  {
    id: 'bk_4115',
    room_id: 'boardroom-b',
    room_name: 'Boardroom B',
    booker_name: 'Vikram Rao',
    start_iso: '2026-12-21T16:00:00+05:30',
    end_iso: '2026-12-21T17:00:00+05:30',
    status: 'CONFIRMED',
  },
];

/**
 * Three booking requests (English, Hinglish, Hindi) paired with the exact
 * Pydantic Intent JSON the LLM proposes (backend/app/schemas.py).
 */
export const ROOMBOT_SCENARIOS = [
  {
    id: 'hinglish',
    tabLabel: 'Hinglish',
    outcomeHint: 'Double booking',
    utterance: 'paune teen se ek ghanta book kar do, Ananya',
    gloss: 'paune teen = 2:45 PM, ek ghanta = 60 min',
    intent: {
      action: 'book',
      attendees: null,
      start_iso: '2026-12-21T14:45:00+05:30',
      duration_min: 60,
      person_name: 'Ananya',
      chosen_option: null,
      cancel_code: null,
      language: 'hinglish',
      confidence: 0.93,
      ambiguity_reason: null,
    },
  },
  {
    id: 'en',
    tabLabel: 'English',
    outcomeHint: 'Accepted',
    utterance: 'Book this room at 11:30 for 45 minutes, Rohan',
    gloss: null,
    intent: {
      action: 'book',
      attendees: null,
      start_iso: '2026-12-21T11:30:00+05:30',
      duration_min: 45,
      person_name: 'Rohan',
      chosen_option: null,
      cancel_code: null,
      language: 'en',
      confidence: 0.96,
      ambiguity_reason: null,
    },
  },
  {
    id: 'hi',
    tabLabel: 'Hindi',
    outcomeHint: 'Over capacity',
    utterance: 'कल सुबह दस बजे से आधे घंटे के लिए छह लोगों का रूम चाहिए',
    gloss: 'Tomorrow 10:00 AM, 30 min, 6 people',
    intent: {
      action: 'book',
      attendees: 6,
      start_iso: '2026-12-22T10:00:00+05:30',
      duration_min: 30,
      person_name: null,
      chosen_option: null,
      cancel_code: null,
      language: 'hi',
      confidence: 0.95,
      ambiguity_reason: null,
    },
  },
];

// --- Deterministic rule helpers mirroring RoomBot's Python core ---

function parseIstDate(iso) {
  return new Date(iso);
}

function getIstParts(date) {
  // Shift UTC ms by +05:30 so UTC getters read Asia/Kolkata wall-clock fields.
  const ist = new Date(date.getTime() + 330 * 60 * 1000);
  return {
    year: ist.getUTCFullYear(),
    month: ist.getUTCMonth() + 1,
    day: ist.getUTCDate(),
    hour: ist.getUTCHours(),
    minute: ist.getUTCMinutes(),
  };
}

function formatClock(date) {
  const { hour, minute } = getIstParts(date);
  const h12 = hour % 12 || 12;
  const ampm = hour < 12 ? 'AM' : 'PM';
  return `${h12}:${String(minute).padStart(2, '0')} ${ampm}`;
}

function formatTimeRange(start, end) {
  return `${formatClock(start)} – ${formatClock(end)}`;
}

function dayKey(date) {
  const p = getIstParts(date);
  return `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`;
}

function workingHoursEndFor(date) {
  const key = dayKey(date);
  return parseIstDate(`${key}T${ROOMBOT_CONFIG.workingHoursEnd}:00+05:30`);
}

function workingHoursStartFor(date) {
  const key = dayKey(date);
  return parseIstDate(`${key}T${ROOMBOT_CONFIG.workingHoursStart}:00+05:30`);
}

function intervalsOverlap(aStart, aEnd, busyList) {
  return busyList.find((b) => aStart < b.end && aEnd > b.start) || null;
}

function resolvePersonName(spoken) {
  if (!spoken) return { status: 'missing', display: 'Ask on confirm' };
  const needle = spoken.trim().toLowerCase();
  const matches = SEED_PEOPLE.filter((full) => full.toLowerCase().startsWith(needle));
  if (matches.length === 1) return { status: 'matched', display: matches[0] };
  if (matches.length > 1) return { status: 'ambiguous', display: matches.join(' / ') };
  return { status: 'guest', display: `${spoken} (guest)` };
}

function findAlternatives(reqRoom, reqStart, reqEnd, attendees) {
  const durMs = reqEnd.getTime() - reqStart.getTime();
  const whEnd = workingHoursEndFor(reqStart);
  const neededCap = attendees || 1;
  const candidates = [];

  const busyByRoom = new Map(
    SEED_ROOMS.map((r) => [
      r.id,
      SCRIPTED_BOOKINGS.filter((b) => b.room_id === r.id)
        .map((b) => ({
          start: parseIstDate(b.start_iso),
          end: parseIstDate(b.end_iso),
          booker_name: b.booker_name,
        }))
        .sort((a, b) => a.start - b.start),
    ])
  );

  // 1. Another room with enough capacity at the exact requested time
  for (const r of SEED_ROOMS) {
    if (r.id === reqRoom.id || r.capacity < neededCap) continue;
    if (!intervalsOverlap(reqStart, reqEnd, busyByRoom.get(r.id) || [])) {
      candidates.push({
        score: 10 + (r.capacity - neededCap),
        room_id: r.id,
        room_name: r.name,
        capacity: r.capacity,
        start: reqStart,
        end: reqEnd,
        kind: 'other_room',
      });
    }
  }

  // 2. Nearest free full-duration slot in the same room (if capacity fits)
  if (reqRoom.capacity >= neededCap) {
    const sameBusy = busyByRoom.get(reqRoom.id) || [];
    let cursor = new Date(reqStart.getTime());
    for (const b of sameBusy) {
      if (b.end <= cursor) continue;
      if (cursor.getTime() + durMs <= b.start.getTime()) break;
      if (b.end > cursor) cursor = new Date(b.end.getTime());
    }
    if (cursor.getTime() + durMs <= whEnd.getTime()) {
      const delayMin = Math.floor((cursor.getTime() - reqStart.getTime()) / 60000);
      candidates.push({
        score: 20 + delayMin / 5,
        room_id: reqRoom.id,
        room_name: reqRoom.name,
        capacity: reqRoom.capacity,
        start: cursor,
        end: new Date(cursor.getTime() + durMs),
        kind: 'next_slot',
      });
    }
  }

  candidates.sort((a, b) => a.score - b.score);
  return candidates.slice(0, 2).map((c, idx) => ({
    id: `opt${idx + 1}`,
    room_id: c.room_id,
    room_name: c.room_name,
    capacity: c.capacity,
    kind: c.kind,
    label: `${c.room_name} (${c.capacity} seats), ${formatTimeRange(c.start, c.end)}`,
  }));
}

/**
 * Evaluates a proposed RoomBot Intent using the same deterministic guards
 * as backend/app/core/{timeparse,availability,booking_fsm,orchestrator}.py.
 */
export function evaluateRoomBotIntent(intent) {
  const reqRoom = SEED_ROOMS.find((r) => r.id === ROOMBOT_CONFIG.kioskRoomId);
  const now = parseIstDate(ROOMBOT_CONFIG.nowIso);
  const checks = [];

  // 1. Confidence gate (orchestrator.py: < 0.45 rejected)
  const confidenceOk = intent.confidence >= 0.45 && intent.action !== 'unknown';
  checks.push({
    rule: 'confidence_gate',
    passed: confidenceOk,
    detail: `${intent.confidence.toFixed(2)} >= 0.45 (${intent.action})`,
  });

  // 2. resolve_and_validate() (timeparse.py)
  const start = parseIstDate(intent.start_iso);
  const dur = intent.duration_min || ROOMBOT_CONFIG.defaultDurationMin;
  const end = new Date(start.getTime() + dur * 60 * 1000);
  const whStart = workingHoursStartFor(start);
  const whEnd = workingHoursEndFor(start);
  const inFuture = start.getTime() >= now.getTime() - 2 * 60 * 1000;
  const durOk = dur >= ROOMBOT_CONFIG.minDurationMin && dur <= ROOMBOT_CONFIG.maxDurationMin;
  const hoursOk = start >= whStart && end <= whEnd && dayKey(start) === dayKey(end);
  const timeOk = inFuture && durOk && hoursOk;
  const dayPrefix = dayKey(start) === dayKey(now) ? 'Today' : 'Tomorrow';

  checks.push({
    rule: 'timeparse.resolve_and_validate',
    passed: timeOk,
    detail: `${dayPrefix} ${formatTimeRange(start, end)} (${dur}m, within 09:00–19:00)`,
  });

  // 3. Capacity check (orchestrator.py)
  const attendees = intent.attendees || 1;
  const capacityOk = attendees <= reqRoom.capacity;
  checks.push({
    rule: 'room.capacity_check',
    passed: capacityOk,
    detail: capacityOk
      ? `${intent.attendees ? `${attendees} seats` : 'default 1 seat'} <= ${reqRoom.name} (${reqRoom.capacity} seats)`
      : `${attendees} requested > ${reqRoom.name} capacity (${reqRoom.capacity} seats)`,
  });

  if (!capacityOk) {
    const alternatives = findAlternatives(reqRoom, start, end, intent.attendees);
    return {
      accepted: false,
      code: 'capacity_exceeded',
      verdict: 'REJECTED · capacity_exceeded',
      reason: `${reqRoom.name} holds ${reqRoom.capacity} people, so a ${attendees}-person booking is blocked before calendar write.`,
      checks,
      alternatives,
      stateTransition: 'Session stays COLLECTING · no PROPOSED row written',
    };
  }

  // 4. Overlap / double-booking check (availability.overlaps + _ROOM_LOCKS)
  const roomBusy = SCRIPTED_BOOKINGS.filter((b) => b.room_id === reqRoom.id).map((b) => ({
    ...b,
    start: parseIstDate(b.start_iso),
    end: parseIstDate(b.end_iso),
  }));
  const conflict = intervalsOverlap(start, end, roomBusy);
  checks.push({
    rule: 'availability.overlaps',
    passed: !conflict,
    detail: conflict
      ? `overlaps ${conflict.booker_name} (${formatTimeRange(conflict.start, conflict.end)}, ${conflict.status})`
      : `0 conflicts on ${reqRoom.id}; _ROOM_LOCKS["${reqRoom.id}"] clear`,
  });

  if (conflict) {
    const alternatives = findAlternatives(reqRoom, start, end, intent.attendees);
    return {
      accepted: false,
      code: 'slot_conflict',
      verdict: 'REJECTED · slot_conflict (double booking)',
      reason: `${reqRoom.name} is already CONFIRMED for ${conflict.booker_name} (${formatTimeRange(conflict.start, conflict.end)}). Blocked before write.`,
      checks,
      alternatives,
      stateTransition: 'Session stays COLLECTING · ranked alternatives returned (max 2)',
    };
  }

  // 5. Person lookup (people.resolve_person)
  const person = resolvePersonName(intent.person_name);
  checks.push({
    rule: 'people.resolve_person',
    passed: true,
    detail: `${intent.person_name || 'guest'} -> ${person.display}`,
  });

  return {
    accepted: true,
    code: 'PROPOSED',
    verdict: 'ACCEPTED · PROPOSED (60s TTL)',
    reason: `All Python guards passed for ${reqRoom.name}, ${dayPrefix.toLowerCase()} ${formatTimeRange(start, end)}.`,
    checks,
    alternatives: [],
    stateTransition:
      'PROPOSED -> confirm_booking() re-checks under _ROOM_LOCKS["huddle-a"] -> CONFIRMED + 4-digit PIN + .ics',
  };
}
