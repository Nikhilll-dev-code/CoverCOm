import random, io
from midiutil import MIDIFile

SCALES = {
    "major": [0, 2, 4, 5, 7, 9, 11],
    "minor": [0, 2, 3, 5, 7, 8, 10],
    "pentatonic": [0, 2, 4, 7, 9],
}

GENRE_INSTRUMENTS = {
    "Pop": 0,
    "Rock": 29,
    "Jazz": 66,
    "Electronic": 81,
}

def generate_midi(plan, genre, tempo, style):
    root = 60
    scale = SCALES.get(plan["scale"], SCALES["major"])
    notes = [root + n for n in scale]

    midi = MIDIFile(2)
    midi.addTempo(0, 0, tempo)
    midi.addProgramChange(0, 0, 0, GENRE_INSTRUMENTS.get(genre, 0))

    time = 0
    length = 32 if style == "complex" else 16

    for _ in range(length):
        note = random.choice(notes)
        duration = random.choice([0.25, 0.5, 1.0])
        velocity = random.randint(70, 110)
        midi.addNote(0, 0, note, time, duration, velocity)
        time += duration

    buf = io.BytesIO()
    midi.writeFile(buf)
    return buf.getvalue()
