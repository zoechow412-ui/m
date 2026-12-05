"""Synthetic Swiss Ephemeris reference; no network geocoding or client data."""
import contextlib
import importlib.util
import io
import json
from pathlib import Path
root = Path.home()/'.codex/skills/vedic-astro'
spec = importlib.util.spec_from_file_location('bridge',root/'scripts/chart_generator.py')
bridge = importlib.util.module_from_spec(spec)
with contextlib.redirect_stdout(io.StringIO()):
    spec.loader.exec_module(bridge)
out=[]
for date in ['1990-05-15','2000-01-01','2020-06-21']:
    with contextlib.redirect_stdout(io.StringIO()):
        c=bridge.collect_chart_data(date,'12:00',22.3193,114.1694,8,'Synthetic reference')
    out.append({'date':date,'asc':c['asc_sign']*30+c['asc_lon'],'positions':c['abs_by_planet']})
print(json.dumps(out))
