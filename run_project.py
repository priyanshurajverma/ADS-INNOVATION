"""
ADS INNOVATION - Project Launcher
Runs both the Next.js Frontend and the Python FastAPI Backend concurrently.
"""

import os
import subprocess
import sys
import time

def start_backend():
    print("[1/2] Starting Python FastAPI Backend on http://localhost:8000 ...")
    backend_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "backend")
    backend_proc = subprocess.Popen(
        [sys.executable, "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"],
        cwd=backend_dir
    )
    return backend_proc

def start_frontend():
    print("[2/2] Starting Next.js Frontend on http://localhost:3000 ...")
    frontend_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "frontend")
    npm_cmd = "npm.cmd" if sys.platform == "win32" else "npm"
    frontend_proc = subprocess.Popen(
        [npm_cmd, "run", "dev"],
        cwd=frontend_dir
    )
    return frontend_proc

def main():
    print("=" * 60)
    print("  ADS INNOVATION - INDUSTRIAL AUTOMATION & IIOT 5.0")
    print("  Tagline: 'You Imagine We Deliver'")
    print("  Offices: Ballabgarh, Faridabad, Haryana")
    print("=" * 60)

    backend_proc = start_backend()
    time.sleep(2)
    frontend_proc = start_frontend()

    print("\n✅ System Running!")
    print("  • Frontend Website: http://localhost:3000")
    print("  • Python API Docs:  http://localhost:8000/docs")
    print("  • IIoT Telemetry:   http://localhost:8000/api/iot-metrics")
    print("  • Press Ctrl+C in this terminal to stop both servers.\n")

    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\nStopping ADS INNOVATION servers...")
        backend_proc.terminate()
        frontend_proc.terminate()
        print("Done.")

if __name__ == "__main__":
    main()
