/**
 * Controls the offscreen-render loading overlay.
 *
 * Pages are painted to an offscreen canvas before being shown, so there is no progressive
 * paint for the user to watch. This overlay fills that gap for visible (non-prerender) work.
 *
 * @param {HTMLElement | null} element
 * @returns {{ setPageLoading: (visible: boolean) => void }}
 */
export function createPageLoading(element) {
    return {
        setPageLoading(visible) {
            if (element == null) {
                return;
            }
            element.hidden = !visible;
            element.setAttribute("aria-hidden", visible ? "false" : "true");
        }
    };
}
