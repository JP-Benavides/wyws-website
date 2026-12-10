from playwright.sync_api import sync_playwright
from pathlib import Path
import json, os
URL = os.environ.get('SLEEP_GAME_URL', 'http://127.0.0.1:5178/wyws-website/')
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'docs/verification'
with sync_playwright() as p:
    browser = p.chromium.launch(channel='chrome')
    errors=[]
    for width,height,label in [(1440,1000,'desktop'),(390,844,'mobile')]:
        page=browser.new_page(viewport={'width':width,'height':height},has_touch=width==390,is_mobile=width==390)
        page.on('pageerror',lambda error: errors.append(str(error)))
        page.goto(URL)
        page.evaluate('document.fonts.ready')
        assert page.locator('#explore').is_visible()
        assert page.locator('#game').is_hidden()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.screenshot(path=str(OUT/f'atlas-{label}.png'),full_page=True)
        page.get_by_role('button',name='Play',exact=True).click()
        page.locator('#start-game').wait_for(state='visible')
        assert page.locator('#start-game').inner_text()=='Play'
        assert page.locator('#game-clue').is_hidden()
        assert page.locator('#guess-map').evaluate('(el) => el.inert')
        page.screenshot(path=str(OUT/f'game-{label}-start.png'),full_page=True)
        page.locator('#start-game').click()
        assert page.locator('#game-overlay').is_hidden()
        assert page.locator('#game-clue').is_visible()
        assert page.locator('#submit-guess').is_disabled()
        fact=page.locator('#clue-text').inner_text()
        page.locator('#guess-map').focus()
        page.keyboard.press('ArrowRight')
        assert page.locator('#submit-guess').is_enabled()
        page.screenshot(path=str(OUT/f'game-{label}.png'),full_page=True)
        page.locator('#submit-guess').click()
        assert page.locator('#start-game').inner_text()=='Retry'
        assert page.locator('#game-clue').is_hidden()
        assert page.locator('.answer-name').is_visible()
        assert page.locator('#guess-map').evaluate('(el) => el.inert')
        result=page.locator('#result-content').inner_text()
        page.locator('#submit-guess').dispatch_event('click')
        assert result==page.locator('#result-content').inner_text()
        page.screenshot(path=str(OUT/f'game-{label}-result.png'),full_page=True)
        page.locator('#start-game').click()
        assert page.locator('#clue-text').inner_text()!=fact
        assert page.locator('#submit-guess').is_disabled()
        assert page.locator('.guess-pin').count()==0
        assert page.locator('.answer-country').count()==0
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.get_by_role('button',name='Explore',exact=True).click()
        page.get_by_role('button',name='Location list',exact=True).click()
        page.get_by_role('button',name='Schedules & inequality',exact=True).click()
        page.locator('.location-button').first.click()
        assert page.locator('#story-panel').is_visible()
        assert page.locator('#story-panel').bounding_box()['height']>=250
        page.get_by_role('button',name='Global climate story',exact=True).click()
        assert page.locator('#story-heading').inner_text()=='Worldwide'
    research = [
        ('finland','Finland',26,64), ('slovakia','Slovakia',19,49),
        ('india','India',79,22), ('united-arab-emirates','United Arab Emirates',54,24),
        ('ireland','Ireland',-8,53), ('south-korea','South Korea',128,36),
    ]
    for index,(story_id,name,lon,lat) in enumerate(research):
        research_page=browser.new_page(viewport={'width':1440,'height':1000})
        research_page.on('pageerror',lambda error: errors.append(str(error)))
        research_page.goto(URL)
        assert research_page.locator('#location-count').inner_text()=='21 locations'
        research_page.get_by_role('button',name='Location list',exact=True).click()
        research_page.locator(f'.location-button[data-story="{story_id}"]').click()
        assert research_page.locator('#story-heading').inner_text()==name
        assert 'not national averages' in research_page.locator('.story-scope').inner_text()
        assert research_page.locator('.site-sources a').get_attribute('href')=='https://doi.org/10.1016/j.sleep.2023.08.010'
        research_page.locator('[data-mode="play"]').click()
        research_page.locator('#start-game').wait_for(state='visible')
        research_page.evaluate('(value) => { Math.random = () => value; }',(12+index+.1)/18)
        research_page.locator('#start-game').click()
        assert '2021' in research_page.locator('#clue-text').inner_text()
        point=research_page.evaluate("""([lon,lat]) => {
            const svg=document.querySelector('.game-world'); const p=svg.createSVGPoint();
            p.x=(lon+180)/.36; p.y=(85-lat)*430/145;
            const screen=p.matrixTransform(svg.getScreenCTM());return {x:screen.x,y:screen.y};
        }""",[lon,lat])
        research_page.mouse.click(point['x'],point['y'])
        research_page.locator('#submit-guess').click()
        assert research_page.locator('.answer-name').inner_text()==name
        assert research_page.locator('.result-points').inner_text().startswith('5,000')
        research_page.close()
    failed=browser.new_page()
    failed.route('**/world.svg',lambda route: route.abort())
    failed.goto(URL)
    failed.get_by_role('button',name='Play',exact=True).click()
    failed.locator('#retry-map').wait_for(state='visible')
    assert failed.locator('#game-overlay').is_hidden()
    failed.unroute('**/world.svg')
    failed.locator('#retry-map').click()
    failed.locator('#start-game').wait_for(state='visible')
    assert failed.locator('#start-game').inner_text()=='Play'
    assert not errors,errors
    print(json.dumps({'passed':True,'pageErrors':errors,'viewports':[1440,390],'flow':'Play → one question → one guess → result → Retry'}))
    browser.close()
