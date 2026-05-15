export function subscribe(callback) {
    window.addEventListener('storage', callback);
    return () => window.removeEventListener('storage', callback);
}

export function getSnapshot(status) {
    const status_snapshot = JSON.parse(localStorage.getItem(`${status}_tasks`))
    return () => {
        status_snapshot.splice(0, status_snapshot.length, ...JSON.parse(localStorage.getItem(`${status}_tasks`)));
        console.log(`status_snapshot: ${status_snapshot}`)
        return status_snapshot
    };
}
