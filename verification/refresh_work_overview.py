"""Use the workspace generator so the public site and the standalone page share one layout."""
import argparse
import subprocess
import sys
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check', action='store_true')
args = parser.parse_args()
root = Path(__file__).resolve().parents[2]
command = [sys.executable, str(root / 'scripts/build-work-overview.py'), '--site-only']
subprocess.run(command + (['--check', '--check-source'] if args.check else ['--refresh-snapshot']),
               cwd=root, check=True)
