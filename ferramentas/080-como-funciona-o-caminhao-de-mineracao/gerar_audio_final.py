import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import shorts_lib as L
if __name__ == "__main__":
    L.build_audio(Path(__file__).parent, ["abertura", "porque", "ciclo", "motor", "motor2", "mecanico", "eletrico", "velocidade", "estrada", "freio", "pneu", "cacamba", "manut", "futuro", "desfecho"])
