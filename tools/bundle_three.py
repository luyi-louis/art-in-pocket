#!/usr/bin/env python3
"""Turn the two module files of three.js into one classic script, src/vendor/three.js, which defines THREE.

Usage: python3 -B tools/bundle_three.py <checkout of github.com/mrdoob/three.js>
A page opened by a double click may not load ES modules (browsers refuse them from file://); a classic script it may.
The code of three.js is kept word for word: only its import and export lines are rewritten."""
# SPDX-License-Identifier: Apache-2.0
import re, sys
from pathlib import Path

build = Path(sys.argv[1]) / "build"
out = Path(__file__).resolve().parent.parent / "src/vendor/three.js"
core, module = ((build / n).read_text(encoding="utf-8") for n in ("three.core.js", "three.module.js"))
names = lambda s: ", ".join(re.sub(r"^(\S+) as (\S+)$", r"\1: \2", n.strip()) for n in s.split(",") if n.strip())
exported = lambda s: ", ".join(re.sub(r"^(\S+) as (\S+)$", r"\2: \1", n.strip()) for n in s.split(",") if n.strip())

core, n = re.subn(r"^export \{([^}]*)\};?\s*$", lambda m: f"return {{ {exported(m[1])} }};", core, flags=re.M)
assert n == 1, f"three.core.js: {n} export lines"
module, n = re.subn(r"^import \{([^}]*)\} from './three\.core\.js';\s*$", lambda m: f"const {{ {names(m[1])} }} = CORE;", module, flags=re.M)
assert n == 1, f"three.module.js: {n} import lines"
module, n = re.subn(r"^export \{([^}]*)\} from './three\.core\.js';\s*$", "", module, flags=re.M)
assert n == 1, f"three.module.js: {n} passed-on export lines"
module, n = re.subn(r"^export \{([^}]*)\};?\s*$", lambda m: f"return {{ ...CORE, {exported(m[1])} }};", module, flags=re.M)
assert n == 1, f"three.module.js: {n} export lines"
assert not re.search(r"^\s*(import|export)\b(?!\s*\()", core + module, flags=re.M), "a module line is left"
revision = re.search(r"const REVISION = '([^']+)'", core)[1]
out.write_text(f"/* three.js r{revision}, copyright 2010-2026 Three.js Authors, MIT licence (LICENSE-three.txt). Its two module files joined into\n   one classic script by tools/bundle_three.py, nothing else changed. */\n"
               f"const THREE = (() => {{\nconst CORE = (() => {{\n{core}\n}})();\n{module}\n}})();\n", encoding="utf-8")
print(f"three.js r{revision}: {out.stat().st_size / 1e6:.1f} MB")
