import { useEffect, useRef, useState } from "react";
import { addJuceEventListener, getJuceInitData, removeJuceEventListener } from "./juce";

export const usePluginEvent = <T, >(eventType: string) => {
    const initValue = useRef(getJuceInitData(eventType));
    const [event, setEvent] = useState<T>();
    useEffect(() => {
        const listener = addJuceEventListener(eventType, setEvent);
        return () => {
            removeJuceEventListener(listener);
        };
    }, [eventType]);
    return event || initValue.current;
}
