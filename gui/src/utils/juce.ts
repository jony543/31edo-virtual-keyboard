// @ts-ignore
import * as Juce from 'juce-framework-frontend';

export const getJuceNativeFunction = (action: string) => Juce.getNativeFunction(action) as (payload?: any, arg2?: any) => Promise<any>;

export const addJuceEventListener = <T>(eventType: string, eventHandler: (obj: T) => void) =>
    (window as any).__JUCE__.backend.addEventListener(eventType, eventHandler);

export const removeJuceEventListener = (listener: [string, any]) =>
    (window as any).__JUCE__.backend.removeEventListener(listener);

export const getJuceInitData = (key: string) =>
    (window as any).__JUCE__.initialisationData?.[key]?.[0];

export const emitJuceEvent = (eventId: string, payload?: any) =>
    (window as any).__JUCE__.backend.emitEvent(eventId, payload || true);
