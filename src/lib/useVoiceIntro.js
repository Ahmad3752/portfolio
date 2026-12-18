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

// The intro never starts on its own: it plays only when the visitor presses Play Intro.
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
