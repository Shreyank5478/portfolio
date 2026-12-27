"""Run in the Developer Snippet Vault repo root after installing requirements.txt."""
import os
from tempfile import TemporaryDirectory

from alembic import command
from alembic.config import Config


def run():
    from app import create_app, _engines

    command.upgrade(Config("alembic.ini"), "head")
    client = create_app(testing=True).test_client()

    def request(method, path, expected, **kwargs):
        response = client.open(path, method=method, **kwargs)
        print(f"{method} {path} -> {response.status_code}")
        if response.status_code != expected:
            raise RuntimeError(f"Expected HTTP {expected}")
        return response.get_json().get("data")

    user = request("POST", "/users", 201, json={"name": "Local demo"})
    auth = {"Authorization": "Bearer " + user["api_key"]}
    snippet = {"title": "Working tree", "category": "git", "code": "git status"}
    saved = request("POST", "/snippets", 201, headers=auth, json=snippet)
    request("GET", "/snippets", 401)
    result = request("GET", "/snippets", 200, headers=auth)
    if result["snippets"] != [saved] or saved["code"] != snippet["code"]:
        raise RuntimeError("Saved snippet did not round-trip")
    print(result["snippets"][0]["code"])
    for engine in _engines.values():
        engine.dispose()


if __name__ == "__main__":
    with TemporaryDirectory() as temp:
        os.environ.pop("DATABASE_URL", None)
        os.environ["DATABASE_PATH"] = os.path.join(temp, "example.db")
        run()
