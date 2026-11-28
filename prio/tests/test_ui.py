"""Exercise the public showcase through its deployed path structure."""
import os
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[2]
VIEWPORTS = (
    ('small-phone', 360, 740),
    ('phone', 390, 844),
    ('tablet', 768, 1024),
    ('intermediate', 1024, 768),
    ('desktop', 1440, 900),
)

def check_size(page, width):
    viewport, content = page.evaluate(
        '() => [document.documentElement.clientWidth, document.documentElement.scrollWidth]'
    )
    assert viewport == width and content <= width + 1, (viewport, content)


FONT_HOSTS = {'fonts.googleapis.com', 'fonts.gstatic.com'}


def run_viewport(browser, base, name, width, height, output):
    touch = width <= 768
    context = browser.new_context(
        viewport={'width': width, 'height': height},
        is_mobile=width <= 390,
        has_touch=touch,
        reduced_motion='reduce' if touch else 'no-preference',
    )
    page = context.new_page()
    page.set_default_timeout(6000)
    errors, unexpected = [], []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('requestfailed', lambda request: errors.append(f'{request.url}: {request.failure}'))
    page.on('response', lambda response: errors.append(f'{response.status} {response.url}')
            if response.status >= 400 else None)
    page.on('request', lambda request: unexpected.append(request.url)
            if urlparse(request.url).netloc not in (urlparse(base).netloc, *FONT_HOSTS) else None)

    try:
        response = page.goto(f'{base}/prio/', wait_until='load')
        assert response.ok
        check_size(page, width)

        # The logo loading screen hands over to the header, or never shows with reduced motion.
        expect(page.locator('#loader')).to_have_count(0)
        expect(page.locator('#navLogo')).to_be_visible()
        if touch:
            assert page.locator('#navLogo .pmark i').first.evaluate(
                "el => getComputedStyle(el).animationName"
            ) == 'none'

        expect(page.get_by_role('heading', level=1)).to_have_text('Stop digging. Start deciding.')
        expect(page.get_by_text('Not public yet')).to_be_visible()
        expect(page.locator('form, input, iframe')).to_have_count(0)
        expect(page.locator('a[href^="http"], a[href^="//"], a[target]')).to_have_count(0)
        for href in page.locator('a[href]').evaluate_all('els => els.map(a => a.getAttribute("href"))'):
            assert href.startswith('#') or href in ('/', '/work/prio/', '/work/prio/#prio-film'), href

        # The demo card checks the team's 18 tasks by itself, then shows the four that need the manager.
        sort = page.get_by_role('button', name='Show my 4')
        expect(sort).to_be_enabled(timeout=15000)
        sort.tap() if touch else sort.click()
        expect(page.locator('#tcard')).to_have_class(re.compile(r'\bsorted\b'))
        expect(page.locator('#rows .tr.sig:visible')).to_have_count(4)
        check_size(page, width)

        if output:
            page.evaluate("window.scrollTo({top:0, behavior:'instant'})")
            page.screenshot(path=output / f'{name}-landing.png', animations='disabled', full_page=True)

        # The ranked list reorders from the keyboard too.
        first = page.locator('#rank .tt').first.text_content()
        page.locator('#rank .grip').first.focus()
        page.keyboard.press('ArrowDown')
        assert page.locator('#rank .tt').nth(1).text_content() == first

        expect(page.get_by_role('link', name='Read the case study')).to_have_attribute('href', '/work/prio/')
        assert not errors, errors
        assert not unexpected, unexpected
        print(f'{name} {width}×{height}: passed', flush=True)
    except Exception:
        if output:
            page.screenshot(path=output / f'{name}-failure.png', full_page=True)
        raise
    finally:
        context.close()


def main():
    output = os.environ.get('PRIO_SCREENSHOT_DIR')
    if output:
        output = Path(output)
        output.mkdir(parents=True, exist_ok=True)
    handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            base = f'http://127.0.0.1:{server.server_port}'
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(
                    executable_path=os.environ.get('PLAYWRIGHT_EXECUTABLE_PATH') or None,
                )
                for name, width, height in VIEWPORTS:
                    run_viewport(browser, base, name, width, height, output)
                browser.close()
                request = playwright.request.new_context(base_url=base)
                try:
                    # Work pages live in folders since the clean URLs change, and the landing page links to Prio's.
                    for path in ('/Dhruvin_Dave_AI_Engineer_CV.pdf', '/work/prio/', '/work/office-vision-twin/',
                                 '/work/airfieldshield/', '/work/musicai/',
                                 '/work/janmitra/', '/work/groundcheck/'):
                        assert request.get(path).ok, path
                    for former_asset in ('demo.html', 'demo.js', 'workflow.js', 'styles.css'):
                        assert request.get(f'/prio/{former_asset}').status == 404
                finally:
                    request.dispose()
        finally:
            server.shutdown()
            thread.join()


if __name__ == '__main__':
    main()
