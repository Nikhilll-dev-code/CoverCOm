import tempfile, os
from midi2audio import FluidSynth

SOUNDFONT_PATH = os.environ.get(
    "SOUNDFONT_PATH",
    "/usr/share/sounds/sf2/FluidR3_GM.sf2"
)

def midi_to_wav(midi_bytes: bytes) -> bytes:
    with tempfile.NamedTemporaryFile(suffix=".mid", delete=False) as f:
        f.write(midi_bytes)
        midi_path = f.name

    wav_path = midi_path.replace(".mid", ".wav")

    fs = FluidSynth(SOUNDFONT_PATH)
    fs.midi_to_audio(midi_path, wav_path)

    with open(wav_path, "rb") as f:
        data = f.read()

    os.remove(midi_path)
    os.remove(wav_path)
    return data
