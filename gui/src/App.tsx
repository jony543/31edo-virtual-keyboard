import React, { useEffect } from 'react';
import './App.css';
import { usePluginEvent } from './utils/plugin';
import { getJuceNativeFunction } from './utils/juce';

const openUrl = getJuceNativeFunction("openUrl");

const root = 60;
const firstNote = root - 29;
const octave = 0;

function App() {
  const notes = usePluginEvent("notes");
  useEffect(() => {
    if (!notes) return;
    const notesArray = notes.split('').map((n: string) => n == '1');
    notesArray.forEach((note: string, index: number) => {
      const reversedIndex = notesArray.length - index - 1;
      const distanceFromRoot = reversedIndex - root;
      const keyId = distanceFromRoot + firstNote + octave * 31;
      if (note) {
        document.getElementById(`note${keyId}`)?.classList.add('press');
      } else {
        document.getElementById(`note${keyId}`)?.classList.remove('press');
      }
    });
  }, [notes]);
  return (
    <>
    <h2>31-EDO Keyboard</h2>
    <div className="keyboard">
      <div className="ivory" id="note0">
        <label><span className="note">C{3 +octave}</span></label>
        <div className="purpleheart right" id="note1">
          <label><span className="note">C</span><span className="ssh"></span></label>
          <div className="ebony right" id="note2">
            <label><span className="note">C</span><span className="sh"></span></label>
          </div>
        </div>
      </div><div className="ivory" id="note5">
        <label><span className="note">D</span></label>
        <div className="purpleheart left" id="note4">
          <label><span className="note">D</span><span className="sfl"></span></label>
          <div className="ebony left" id="note3">
            <label><span className="note">D</span><span className="fl"></span></label>
          </div>
        </div>
        <div className="purpleheart right" id="note6">
          <label><span className="note">D</span><span className="ssh"></span></label>
          <div className="ebony right" id="note7">
            <label><span className="note">D</span><span className="sh"></span></label>
          </div>
        </div>
      </div><div className="ivory" id="note10">
        <label><span className="note">E</span></label>
        <div className="purpleheart left" id="note9">
          <label><span className="note">E</span><span className="sfl"></span></label>
          <div className="ebony left" id="note8">
            <label><span className="note">E</span><span className="fl"></span></label>
          </div>
        </div>
        <div className="purpleheart right" id="note11">
          <label><span className="note">E</span><span className="ssh"></span></label>
        </div>
      </div><div className="ivory" id="note13">
        <label><span className="note">F</span></label>
        <div className="purpleheart left" id="note12">
          <label><span className="note">F</span><span className="sfl"></span></label>
        </div>
        <div className="purpleheart right" id="note14">
          <label><span className="note">F</span><span className="ssh"></span></label>
          <div className="ebony right" id="note15">
            <label><span className="note">F</span><span className="sh"></span></label>
          </div>
        </div>
      </div><div className="ivory" id="note18">
        <label><span className="note">G</span></label>
        <div className="purpleheart left" id="note17">
          <label><span className="note">G</span><span className="sfl"></span></label>
          <div className="ebony left" id="note16">
            <label><span className="note">G</span><span className="fl"></span></label>
          </div>
        </div>
        <div className="purpleheart right" id="note19">
          <label><span className="note">G</span><span className="ssh"></span></label>
          <div className="ebony right" id="note20">
            <label><span className="note">G</span><span className="sh"></span></label>
          </div>
        </div>
      </div><div className="ivory" id="note23">
        <label><span className="note">A</span></label>
        <div className="purpleheart left" id="note22">
          <label><span className="note">A</span><span className="sfl"></span></label>
          <div className="ebony left" id="note21">
            <label><span className="note">A</span><span className="fl"></span></label>
          </div>
        </div>
        <div className="purpleheart right" id="note24">
          <label><span className="note">A</span><span className="ssh"></span></label>
          <div className="ebony right" id="note25">
            <label><span className="note">A</span><span className="sh"></span></label>
          </div>
        </div>
      </div><div className="ivory" id="note28">
        <label><span className="note">B</span></label>
        <div className="purpleheart left" id="note27">
          <label><span className="note">B</span><span className="sfl"></span></label>
          <div className="ebony left" id="note26">
            <label><span className="note">B</span><span className="fl"></span></label>
          </div>
        </div>
        <div className="purpleheart right" id="note29">
          <label><span className="note">B</span><span className="ssh"></span></label>
        </div>
      </div><div className="ivory" id="note31">
        <label><span className="note">C{4 + octave}</span></label>
        <div className="purpleheart left" id="note30">
          <label><span className="note">C</span><span className="sfl"></span></label>
        </div>
        <div className="purpleheart right" id="note32">
          <label><span className="note">C</span><span className="ssh"></span></label>
          <div className="ebony right" id="note33">
            <label><span className="note">C</span><span className="sh"></span></label>
          </div>
        </div>
      </div><div className="ivory" id="note36">
        <label><span className="note">D</span></label>
        <div className="purpleheart left" id="note35">
          <label><span className="note">D</span><span className="sfl"></span></label>
          <div className="ebony left" id="note34">
            <label><span className="note">D</span><span className="fl"></span></label>
          </div>
        </div>
        <div className="purpleheart right" id="note37">
          <label><span className="note">D</span><span className="ssh"></span></label>
          <div className="ebony right" id="note38">
            <label><span className="note">D</span><span className="sh"></span></label>
          </div>
        </div>
      </div><div className="ivory" id="note41">
        <label><span className="note">E</span></label>
        <div className="purpleheart left" id="note40">
          <label><span className="note">E</span><span className="sfl"></span></label>
          <div className="ebony left" id="note39">
            <label><span className="note">E</span><span className="fl"></span></label>
          </div>
        </div>
        <div className="purpleheart right" id="note42">
          <label><span className="note">E</span><span className="ssh"></span></label>
        </div>
      </div><div className="ivory" id="note44">
        <label><span className="note">F</span></label>
        <div className="purpleheart left" id="note43">
          <label><span className="note">F</span><span className="sfl"></span></label>
        </div>
        <div className="purpleheart right" id="note45">
          <label><span className="note">F</span><span className="ssh"></span></label>
          <div className="ebony right" id="note46">
            <label><span className="note">F</span><span className="sh"></span></label>
          </div>
        </div>
      </div><div className="ivory" id="note49">
        <label><span className="note">G</span></label>
        <div className="purpleheart left" id="note48">
          <label><span className="note">G</span><span className="sfl"></span></label>
          <div className="ebony left" id="note47">
            <label><span className="note">G</span><span className="fl"></span></label>
          </div>
        </div>
        <div className="purpleheart right" id="note50">
          <label><span className="note">G</span><span className="ssh"></span></label>
          <div className="ebony right" id="note51">
            <label><span className="note">G</span><span className="sh"></span></label>
          </div>
        </div>
      </div><div className="ivory" id="note54">
        <label><span className="note">A</span></label>
        <div className="purpleheart left" id="note53">
          <label><span className="note">A</span><span className="sfl"></span></label>
          <div className="ebony left" id="note52">
            <label><span className="note">A</span><span className="fl"></span></label>
          </div>
        </div>
        <div className="purpleheart right" id="note55">
          <label><span className="note">A</span><span className="ssh"></span></label>
          <div className="ebony right" id="note56">
            <label><span className="note">A</span><span className="sh"></span></label>
          </div>
        </div>
      </div><div className="ivory" id="note59">
        <label><span className="note">B</span></label>
        <div className="purpleheart left" id="note58">
          <label><span className="note">B</span><span className="sfl"></span></label>
          <div className="ebony left" id="note57">
            <label><span className="note">B</span><span className="fl"></span></label>
          </div>
        </div>
        <div className="purpleheart right" id="note60">
          <label><span className="note">B</span><span className="ssh"></span></label>
        </div>
      </div><div className="ivory" id="note62">
        <label><span className="note">C{5 + octave}</span></label>
        <div className="purpleheart left" id="note61">
          <label><span className="note">C</span><span className="sfl"></span></label>
        </div>
      </div>
    </div>
    <div id="credits">
      UI designed by <a href="#" onClick={() => openUrl("https://github.com/girapet/31edo")}>girapet</a> 
    </div>
    </>
  );
}

export default App;
