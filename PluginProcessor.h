#pragma once

#include <juce_audio_processors/juce_audio_processors.h>
#include <juce_core/juce_core.h>
#include <juce_events/juce_events.h>

using namespace juce;
class PluginProcessor : public AudioProcessor, public ChangeBroadcaster
{
public:
    PluginProcessor() {}
    ~PluginProcessor() override {}

    const String getName() const override { return "31EDO Virtual Keyboard"; }
    void prepareToPlay(double sampleRate, int samplesPerBlock) override {
        ignoreUnused(sampleRate, samplesPerBlock);
    }
    void releaseResources() override {}
    void processBlock(AudioBuffer<float>& buffer, MidiBuffer& midiMessages) override {
        ignoreUnused(buffer);
        bool notesChanged = false;
        for (auto midiMessage : midiMessages) {
            const auto msg = midiMessage.getMessage();
            if (msg.isNoteOn()) {
                notes.setBit(msg.getNoteNumber());
                notesChanged = true;
            } else if (msg.isNoteOff()) {
                notes.clearBit(msg.getNoteNumber());
                notesChanged = true;
            } else if (msg.isAllNotesOff()) {
                notes.clear();
                notesChanged = true;
            }
        }
        if (notesChanged) {
            sendChangeMessage();
        }
    }
    double getTailLengthSeconds() const override { return 0.0; }
    bool acceptsMidi() const override { return true; }
    bool producesMidi() const override { return false; }
    int getNumPrograms() override { return 1; }
    int getCurrentProgram() override { return 0; }
    void setCurrentProgram (int index) override { ignoreUnused(index); }
    const String getProgramName (int index) override { ignoreUnused(index); return "Default"; }
    void changeProgramName (int index, const String& newName) override { ignoreUnused(index, newName); }
    void getStateInformation (MemoryBlock& destData) override { ignoreUnused(destData); }
    void setStateInformation (const void* data, int sizeInBytes) override { ignoreUnused(data, sizeInBytes); }

    bool hasEditor() const override { return true; }
    AudioProcessorEditor* createEditor() override;

private:
    friend class WebViewPluginAudioProcessorEditor;
    BigInteger notes;
};