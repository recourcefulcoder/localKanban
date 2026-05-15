export const CUSTOM_STORAGE_EVENT = "localStorage:changed";

export function subscribe(callback) {
    window.addEventListener('storage', callback);
    window.addEventListener(CUSTOM_STORAGE_EVENT, callback);

    return () => {
        window.removeEventListener('storage', callback)
        window.addEventListener(CUSTOM_STORAGE_EVENT, callback);
    };
}

export function getSnapshot(status) {
    return () => {
        console.log("Storage changed, snapshot called");
        return localStorage.getItem(`${status}_tasks`);
    };
}
