let events = {};

try {
    // Dynamic import for Vite / ES modules
    const customConfigModule = import("../../../custom.config");
    events = customConfigModule.events || {};
} catch (error) {
    if (error.code === 'MODULE_NOT_FOUND') {
        events = {};
    } else {
        throw error;
    }
}

export const eventListener = {
    handleEvent,
};

export const eventTypes = {
    kochava: 'KOCHAVA',
};

export async function handleEvent({
    type,       // eg: 'kochava'
    code,       // event code
    data,
    object_type // object type, e.g., string or object
}) {
    console.log("AAAA handleEvent type: ", type);
    console.log("AAAA handleEvent code: ", code);
    console.log("AAAA handleEvent object_type: ", object_type);
    console.log("AAAA handleEvent data: ", data);

    if (type === eventTypes.kochava) {
        const kochava = events?.kochava ?? null;
        if (kochava?.sendEvent) {
            await kochava.sendEvent(object_type, code, data);
        }
    }
}
