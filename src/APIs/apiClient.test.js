import { describe, expect, it } from "vitest";
import api, { getCurrentUserId, setAuthToken } from "./apiClient";

describe("apiClient auth helpers", () => {
  it("stores and clears the Clerk session token and user id", () => {
    setAuthToken("session-token", "user_123");

    expect(api.defaults.headers.common.Authorization).toBe(
      "Bearer session-token"
    );
    expect(getCurrentUserId()).toBe("user_123");

    setAuthToken(null, null);
    expect(api.defaults.headers.common.Authorization).toBeUndefined();
    expect(getCurrentUserId()).toBeNull();
  });
});
