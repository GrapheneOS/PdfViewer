import { describe, expect, it, vi } from "vitest";
import { createPageLoading } from "./loading.js";

describe("createPageLoading", () => {
    it("shows and hides the overlay with matching aria state", () => {
        const element = {
            hidden: true,
            setAttribute: vi.fn(),
        };
        const { setPageLoading } = createPageLoading(element);

        setPageLoading(true);
        expect(element.hidden).toBe(false);
        expect(element.setAttribute).toHaveBeenCalledWith("aria-hidden", "false");

        setPageLoading(false);
        expect(element.hidden).toBe(true);
        expect(element.setAttribute).toHaveBeenCalledWith("aria-hidden", "true");
    });

    it("is a no-op when the overlay element is missing", () => {
        expect(() => createPageLoading(null).setPageLoading(true)).not.toThrow();
        expect(() => createPageLoading(undefined).setPageLoading(true)).not.toThrow();
    });
});

