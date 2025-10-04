#include "PluginProcessor.h"
#include "PluginEditor.h"

AudioProcessorEditor* PluginProcessor::createEditor() { 
    return new WebViewPluginAudioProcessorEditor(*this);
}

juce::AudioProcessor* JUCE_CALLTYPE createPluginFilter() {
    return new PluginProcessor();
}