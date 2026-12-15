"""Mixa narracao + SFX (whoosh nas trocas de cena, click no fim). Logica em ../_lib/shorts_lib.py.
Rode DEPOIS de render_video.py (le output/cuts.json com os instantes de troca de cena)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import shorts_lib as L

if __name__ == "__main__":
    L.build_audio(Path(__file__).parent, ["abertura", "fraqueza", "p1", "porque", "p2", "p3", "p4", "desfecho"])
