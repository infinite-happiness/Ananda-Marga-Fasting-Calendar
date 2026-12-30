"""Project tasks, chosen from a menu with the arrow keys (Windows)."""

import json
import msvcrt
import os
import subprocess
import sys
import urllib.request

ROOT = os.path.dirname(os.path.realpath(__file__))
SITES_URL = "https://infinite-happiness.github.io/assets/nav/sites.json"
FALLBACK_PATH = "data/sites.fallback.js"


def git(*args):
    """Runs git in the project root and returns what it printed."""
    result = subprocess.run(
        ["git", *args], cwd=ROOT, check=True, stdout=subprocess.PIPE, text=True
    )
    return result.stdout


def update_fallback():
    """Saves the live sites.json as a script that layout.js can load."""
    with urllib.request.urlopen(SITES_URL, timeout=30) as response:
        text = response.read().decode("utf-8-sig")

    # Fail here rather than deploy a broken copy
    if not isinstance(json.loads(text).get("sites"), list):
        raise ValueError("sites.json has no list of sites")

    content = "window.sitesFallback = " + "\n".join(text.strip().splitlines()) + ";\n"
    path = os.path.join(ROOT, FALLBACK_PATH)
    with open(path, "w", encoding="utf-8", newline="\n") as file:
        file.write(content)


def deploy():
    update_fallback()

    if git("status", "--porcelain", "--", FALLBACK_PATH):
        git("add", "--", FALLBACK_PATH)
        # The path limits the commit to this file, even if other changes are staged
        print(git("commit", "-m", "UPDATE sites.fallback.js", "--", FALLBACK_PATH))

    git("push")
    print("Deployed.")


# Menu entries in display order, None leaves the program
ACTIONS = [("Deploy", deploy), ("Exit", None)]


def choose():
    """Returns the action picked with the up and down arrows and Enter."""
    selected = 0
    while True:
        os.system("cls")
        for index, (label, _) in enumerate(ACTIONS):
            print(("> " if index == selected else "  ") + label)

        key = msvcrt.getwch()
        if key in ("\x00", "\xe0"):  # Prefix of arrow and other special keys
            key = msvcrt.getwch()
            if key == "H":  # Up
                selected = (selected - 1) % len(ACTIONS)
            elif key == "P":  # Down
                selected = (selected + 1) % len(ACTIONS)
        elif key == "\r":
            return ACTIONS[selected][1]
        elif key in ("\x1b", "\x03"):  # Esc, Ctrl+C
            return None


def main():
    action = choose()
    if action is None:
        return

    try:
        action()
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        sys.exit(f"Failed: {error}")


if __name__ == "__main__":
    main()
