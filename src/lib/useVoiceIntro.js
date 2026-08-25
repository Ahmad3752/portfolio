"use client";

import { useSyncExternalStore } from "react";

const INTRO_URL = "/audio/intro.mp3";

let audio = null;
let state = "idle"; // "idle" | "loading" | "playing"
const listeners = new Set();

function emit() {
    listeners.forEach((listener) => listener());
}

function setState(next) {
    if (state === next) return;
    state = next;
    emit();
}

function getAudio() {
    if (typeof window === "undefined") return null;
    if (!audio) {
        audio = new Audio(INTRO_URL);
        audio.preload = "none";
        audio.addEventListener("playing", () => setState("playing"));
        audio.addEventListener("pause", () => setState("idle"));
        audio.addEventListener("ended", () => {
            audio.currentTime = 0;
            setState("idle");
        });
        audio.addEventListener("error", () => setState("idle"));
    }
    return audio;
}

async function toggleVoiceIntro() {
    const current = getAudio();
    if (!current) return;
    if (current.paused) {
        setState("loading");
        try {
            await current.play();
        } catch {
            setState("idle");
        }
    } else {
        current.pause();
    }
}

function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

// Autoplay: browsers block unmuted audio until first user interaction.
// Try immediately; if blocked, start on the visitor's first interaction anywhere.
let interactionStartBound = false;

function attemptPlay() {
    const current = getAudio();
    if (!current || state !== "idle") return false;
    setState("loading");
    current.play().catch(() => {
        if (state === "loading") setState("idle");
        bindInteractionStart();
    });
    return true;
}

function bindInteractionStart() {
    if (interactionStartBound) return;
    interactionStartBound = true;

    const start = () => {
        window.removeEventListener("pointerdown", start);
        window.removeEventListener("keydown", start);
        window.removeEventListener("touchstart", start);
        attemptPlay();
    };
    window.addEventListener("pointerdown", start, { once: false });
    window.addEventListener("keydown", start, { once: false });
    window.addEventListener("touchstart", start, { once: false });
}

export function primeVoiceIntro() {
    if (typeof window === "undefined") return;
    attemptPlay();
}

const getSnapshot = () => state;
const getServerSnapshot = () => "idle";

export default function useVoiceIntro() {
    const voiceState = useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot,
    );
    return [voiceState, toggleVoiceIntro];
}
