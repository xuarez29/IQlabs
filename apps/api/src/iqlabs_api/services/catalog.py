"""Carga diccionarios CSV versionados para analitos, rangos y reglas."""

from __future__ import annotations

from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path

import pandas as pd

BASE_DIR = Path(__file__).resolve().parents[5]
CSV_DIR = BASE_DIR / "data" / "csv"


@dataclass(frozen=True)
class CatalogBundle:
    analytes: pd.DataFrame
    ranges: pd.DataFrame
    unit_map: pd.DataFrame
    rules: pd.DataFrame
    aliases: pd.DataFrame


@lru_cache(maxsize=1)
def load_catalog() -> CatalogBundle:
    analytes = pd.read_csv(CSV_DIR / "analitos.csv")
    ranges = pd.read_csv(CSV_DIR / "rangos.csv")
    unit_map = pd.read_csv(CSV_DIR / "unit_map.csv")
    rules = pd_read_csv_safe("rules.csv")
    aliases = pd.read_csv(CSV_DIR / "analyte_aliases.csv")

    return CatalogBundle(
        analytes=analytes,
        ranges=ranges,
        unit_map=unit_map,
        rules=rules,
        aliases=aliases,
    )


def pd_read_csv_safe(filename: str) -> pd.DataFrame:
    path = CSV_DIR / filename
    if not path.exists():
        raise FileNotFoundError(f"No se encontró {filename} en {CSV_DIR}")
    return pd.read_csv(path)


def get_version_hash() -> str:
    """Devuelve un hash simple basado en la última modificación de los CSV."""
    import hashlib

    m = hashlib.sha1()
    for path in sorted(CSV_DIR.glob("*.csv")):
        m.update(str(path.stat().st_mtime_ns).encode())
    return m.hexdigest()
