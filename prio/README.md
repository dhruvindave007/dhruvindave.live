# Prio portfolio landing page

`/prio/` is a single static page: Prio checks a team's work by itself and hands the manager only what needs them. It opens with a short loading screen built from Prio's three-bar logo (skipped for reduced motion, and a tap skips it). Every interactive piece (the demo card, the ranked list, the approvals and the team view) runs on made-up demo data in the browser. There is no sign-in, integration, or sample workspace. Keep private application URLs, data, and interfaces outside this repository.

Use Python 3.12 to install and run the same browser checks as CI from the portfolio repository root:

```sh
python -m pip install -r prio/tests/requirements.txt
python -m playwright install --only-shell chromium
PRIO_SCREENSHOT_DIR=/tmp/prio-screens python prio/tests/test_ui.py
```

The test serves the repository over local HTTP and checks the landing page at five widths: the loading screen hands over to the header, the demo card finds the four tasks that need the manager, the ranked list reorders from the keyboard, links stay on this site, nothing loads from outside it except Google Fonts, and the former demo and workflow files are gone. CI uploads screenshots for inspection.
