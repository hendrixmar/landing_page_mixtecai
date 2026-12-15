"""Release the static site after the image scan."""

import json
import os
import re
import time
from pathlib import Path
from urllib.error import URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

HOST = "artesanosdigitales.cloud"


def api(route, payload=None):
    request = Request(
        os.environ["DOKPLOY_URL"].rstrip("/") + "/" + route,
        data=json.dumps(payload).encode() if payload is not None else None,
        headers={
            "x-api-key": os.environ["DOKPLOY_API_KEY"],
            "Content-Type": "application/json",
        },
    )
    with urlopen(request, timeout=30) as response:
        data = response.read()
        return json.loads(data) if data else None


def deploy():
    sha = os.environ["CI_COMMIT_SHA"]
    if (
        os.environ["CI_PIPELINE_EVENT"] != "push"
        or os.environ["CI_COMMIT_BRANCH"] != "main"
        or not re.fullmatch("[0-9a-f]{40}", sha)
    ):
        raise ValueError("Only a push to main can start a production release.")

    target = {"composeId": os.environ["COMPOSE_ID"]}
    query = urlencode(target)
    current = api("compose.one?" + query)
    domains = current["domains"]
    if (
        current["name"] != "mixtecai-prod"
        or current["sourceType"] != "raw"
        or len(domains) != 1
        or domains[0]["host"] != HOST
        or not domains[0]["https"]
        or domains[0]["serviceName"] != "web"
        or domains[0]["port"] != 8080
    ):
        raise ValueError("The Dokploy service does not match the production site.")

    history = "deployment.allByCompose?" + query
    previous = api(history)
    if any(item["status"] in {"running", "queued"} for item in previous):
        raise RuntimeError("A deployment is already in progress.")
    old_ids = {item["deploymentId"] for item in previous}
    tag = "prod-" + sha
    title = f"Mixtecai {os.environ['CI_PIPELINE_NUMBER']} {tag}"
    env = re.sub(r"(?m)^TAG=.*$", "", current.get("env") or "")
    api("compose.update", {
        **target,
        "env": f"{env.rstrip()}\nTAG={tag}\n",
        "composeFile": (Path(__file__).resolve().parents[1] / "compose.dokploy.yml").read_text(),
        "autoDeploy": False,
        "sourceType": "raw",
    })
    api("compose.deploy", {**target, "title": title})
    for _ in range(120):
        time.sleep(5)
        release = next((item for item in api(history)
                        if item["deploymentId"] not in old_ids and item["title"] == title), None)
        if release and release["status"] == "error":
            raise RuntimeError("Dokploy could not deploy the site.")
        if release and release["status"] == "done":
            break
    else:
        raise TimeoutError("Dokploy did not finish the release.")

    for _ in range(36):
        try:
            with urlopen(f"https://{HOST}/health", timeout=8) as response:
                if response.read().strip() == sha.encode():
                    print(f"HTTPS is ready for {tag}.")
                    return
        except (URLError, TimeoutError):
            pass
        time.sleep(5)
    raise TimeoutError("The public site did not return the expected commit ID.")


if __name__ == "__main__":
    deploy()
