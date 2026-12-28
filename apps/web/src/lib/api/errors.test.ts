import { describe, expect, it } from "vitest";

import { ApiError } from "@/lib/api/client";
import { apiErrorDescription } from "@/lib/api/errors";

describe("apiErrorDescription", () => {
  it("includes the API request id when present", () => {
    expect(
      apiErrorDescription(new ApiError(500, "INTERNAL", "Boom", "req_123"), "Fallback"),
    ).toBe("Boom (request req_123)");
  });

  it("falls back to the message for other errors and to the fallback otherwise", () => {
    expect(apiErrorDescription(new Error("Nope"), "Fallback")).toBe("Nope");
    expect(apiErrorDescription("unknown", "Fallback")).toBe("Fallback");
  });
});
