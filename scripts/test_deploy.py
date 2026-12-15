import os
import unittest
from unittest.mock import patch

import deploy

SHA = "a" * 40


@patch.dict(os.environ, CI_COMMIT_SHA=SHA, CI_COMMIT_BRANCH="main",
            CI_PIPELINE_EVENT="push", CI_PIPELINE_NUMBER="8", COMPOSE_ID="test")
@patch("deploy.api")
class DeploymentTest(unittest.TestCase):
    def test_rejects_pull_requests(self, api):
        os.environ["CI_PIPELINE_EVENT"] = "pull_request"
        with self.assertRaises(ValueError):
            deploy.deploy()
        api.assert_not_called()

    def test_rejects_another_domain(self, api):
        api.return_value = {"name": "mixtecai-prod", "sourceType": "raw",
                            "domains": [{"host": "example.org"}]}
        with self.assertRaises(ValueError):
            deploy.deploy()
        self.assertEqual(api.call_count, 1)

    def test_release(self, api):
        target = {"name": "mixtecai-prod", "sourceType": "raw", "env": "KEEP=1\nTAG=old",
                  "domains": [{"host": deploy.HOST, "https": True, "serviceName": "web", "port": 8080}]}
        release = {"deploymentId": "new", "title": "Mixtecai 8 prod-" + SHA, "status": "done"}
        api.side_effect = [target, [], None, None, [release]]
        with patch("deploy.time.sleep"), patch("deploy.urlopen") as get:
            get.return_value.__enter__.return_value.read.side_effect = [b"old", SHA.encode()]
            deploy.deploy()
        self.assertEqual(api.call_args_list[2].args[1]["env"], f"KEEP=1\nTAG=prod-{SHA}\n")
        self.assertEqual(api.call_args_list[3].args[0], "compose.deploy")
        self.assertEqual(get.call_count, 2)
