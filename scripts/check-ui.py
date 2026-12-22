"""Run with Python Playwright and Chrome against a running Expo web server."""
import os
from playwright.sync_api import sync_playwright, expect

base = os.getenv("BLUEGUARD_URL", "http://localhost:8081")
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome")
    page = browser.new_page(viewport={"width": 390, "height": 844})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(base + "/s02", wait_until="domcontentloaded", timeout=120000)
    page.get_by_text("English", exact=True).first.wait_for(timeout=120000)

    def screen(n):
        page.evaluate("""path => {
            history.pushState(null, '', path)
            window.dispatchEvent(new PopStateEvent('popstate'))
        }""", f"/s{n:02}")
        page.wait_for_timeout(500)

    def click(x, y):
        page.mouse.click(x, y)
        page.wait_for_timeout(300)

    def box(text):
        return page.get_by_text(text, exact=True).first.bounding_box(timeout=3500)

    def check(condition, message):
        if not condition:
            errors.append(message)

    click(180, 610)
    title = box("Choose a language")
    check(title["y"] + title["height"] <= box("You can change this later in Settings.")["y"], "S02 title overlap")
    check(page.get_by_role("radio", checked=True).count() == 1, "S02 single selection")
    click(190, 770)
    expect(page.get_by_text("Create account", exact=True).first).to_be_visible(timeout=5000)
    screen(2)
    click(180, 527)
    screen(4)
    check(page.get_by_role("checkbox", checked=True).count() == 0, "S04 consent default")
    click(32, 550)
    check(page.get_by_role("checkbox", checked=True).count() > 0, "S04 consent toggle")
    screen(14)
    check(page.get_by_role("switch").count() == 2, "S14 switch count")
    click(195, 566)
    check(page.get_by_text("Dọn biển Mỹ Khê", exact=True).first.evaluate(
        "e => getComputedStyle(e).color") == "rgb(16, 63, 67)", "S14 preview contrast")
    screen(30)
    check(page.get_by_role("switch").count() == 5, "S30 visible switches")
    click(342, 290)
    check(page.get_by_role("switch", checked=True).count() == 3, "S30 toggle")
    click(347, 71)
    screen(35)
    click(350, 371)
    check(page.get_by_role("checkbox", checked=True).count() == 2, "S35 filters")
    screen(33)
    check("BG-001" not in page.locator("body").inner_text(), "S33 stale marker label")
    screen(38)
    check(page.get_by_role("checkbox", checked=True).count() == 2, "S38 initial selection")
    click(140, 359)
    click(140, 509)
    click(140, 584)
    check(page.get_by_role("checkbox", checked=True).count() == 3, "S38 multiple selection")
    screen(39)
    for x in (314, 76, 195):
        click(x, 292)
        check(page.get_by_role("radio", checked=True).count() == 1, "S39 single selection")
        check(page.get_by_text("Vừa", exact=True).count() == 1, "S39 duplicate text")
    screen(40)
    page.locator("input").first.fill("Cạnh cầu gỗ")
    screen(41)
    check("Cạnh cầu gỗ" in page.locator("body").inner_text(), "S40 to S41 location")
    screen(40)
    expect(page.locator("input").first).to_have_value("Cạnh cầu gỗ")
    screen(52)
    page.locator("textarea").first.fill("Có dây câu")
    click(190, 773)
    screen(41)
    check("Có dây câu" in page.locator("body").inner_text(), "S52 saved note")
    for n in (44, 45):
        screen(n)
        click(195, 606 if n == 44 else 575)
        check(page.get_by_text("Chọn một phương án", exact=True).count() == 0, f"S{n} stale CTA")
    screen(54)
    for y in (534, 602, 534):
        click(180, y)
    check(page.locator('[aria-expanded="true"]').count() == 0, "S54 close after reflow")
    for n, y in [(97,128), (98,645)]:
        screen(n)
        for x in (81,309,195):
            click(x,y)
            check(page.get_by_role("tab", selected=True).count() == 1, f"S{n} active tab")
            check(page.evaluate("""() => [...document.querySelectorAll('div')].filter(e =>
              !e.childElementCount && /^[0-9,.]+ kg$/.test(e.innerText)
            ).every(e => e.offsetHeight <= parseFloat(getComputedStyle(e).lineHeight)+1)"""), f"S{n} wrapped weight")
    browser.close()
    assert not errors, errors
    print("UI regression checks passed")
