type LogLevel = "debug" | "info" | "warn" | "error";

const LEVEL_PRIORITY: Record<LogLevel, number> = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3,
};

const STYLES: Record<LogLevel, string> = {
    debug: "background: #64748b; color: #fff; padding: 2px 6px; border-radius: 3px; font-weight: bold;",
    info: "background: #0284c7; color: #fff; padding: 2px 6px; border-radius: 3px; font-weight: bold;",
    warn: "background: #d97706; color: #fff; padding: 2px 6px; border-radius: 3px; font-weight: bold;",
    error: "background: #dc2626; color: #fff; padding: 2px 6px; border-radius: 3px; font-weight: bold;",
};

export class BrowserLogger {
    private minLevel: LogLevel;

    constructor(overrideLevel?: LogLevel) {
        this.minLevel = overrideLevel ?? this.detectDefaultLevel();
    }

    private detectDefaultLevel(): LogLevel {
        const stored = typeof localStorage !== "undefined"
            ? (localStorage.getItem("LOG_LEVEL") as LogLevel | null)
            : null;
        if (stored && stored in LEVEL_PRIORITY) return stored;

        if (import.meta.env?.MODE === "test" || import.meta.env?.VITEST) {
            return "warn";
        }

        return import.meta.env?.DEV ? "debug" : "warn";
    }

    private log(level: LogLevel, message: string, ...args: unknown[]) {
        if (LEVEL_PRIORITY[level] < LEVEL_PRIORITY[this.minLevel]) return;

        const time = new Date().toTimeString().slice(0, 5);
        console[level](
            `%c${level.toUpperCase()}%c ${time} — ${message}`,
            STYLES[level],
            "color: inherit;",
            ...args
        );
    }

    debug = (msg: string, ...args: unknown[]) => this.log("debug", msg, ...args);
    info = (msg: string, ...args: unknown[]) => this.log("info", msg, ...args);
    warn = (msg: string, ...args: unknown[]) => this.log("warn", msg, ...args);
    error = (msg: string, ...args: unknown[]) => this.log("error", msg, ...args);
}

export const log = new BrowserLogger();