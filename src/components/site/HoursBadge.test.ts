import { describe, expect, it } from "vitest";
import { isOpen, shift, type HoursRow } from "./HoursBadge";

const rows: HoursRow[] = [{ day: 1, open: "09:30", close: "18:00" }]; // Monday, IST

describe("hours", () => {
  it("converts IST to Gulf time", () => {
    expect(shift("09:30", "india")).toBe("09:30");
    expect(shift("09:30", "uae")).toBe("08:00");
    expect(shift("09:30", "saudi")).toBe("07:00");
    expect(shift("00:30", "saudi")).toBe("22:00");
  });

  it("knows when the help desk is open (in IST, whatever the visitor's zone)", () => {
    // Monday 2026-12-07 10:00 IST = 04:30 UTC
    expect(isOpen(rows, new Date("2026-12-07T04:30:00Z"))).toBe(true);
    // Monday 18:30 IST = 13:00 UTC
    expect(isOpen(rows, new Date("2026-12-07T13:00:00Z"))).toBe(false);
    // Sunday 23:00 UTC = Monday 04:30 IST: still closed
    expect(isOpen(rows, new Date("2026-12-06T23:00:00Z"))).toBe(false);
    // Sunday 20:00 UTC = Monday 01:30 IST; Monday 04:00 UTC = 09:30 IST open
    expect(isOpen(rows, new Date("2026-12-07T04:00:00Z"))).toBe(true);
  });
});
