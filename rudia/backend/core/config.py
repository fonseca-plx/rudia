import os
from pathlib import Path


def env_or_file(name: str, default: str = "") -> str:
    """Read a setting from NAME or from the file referenced by NAME_FILE."""
    value = os.getenv(name)
    if value is not None:
        return value

    file_path = os.getenv(f"{name}_FILE")
    if not file_path:
        return default

    return Path(file_path).read_text(encoding="utf-8").strip()


def csv_env(name: str) -> list[str]:
    return [value.strip() for value in os.getenv(name, "").split(",") if value.strip()]
