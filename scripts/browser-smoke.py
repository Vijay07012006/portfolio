from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import os
from urllib.parse import urlparse, parse_qs
base=os.environ.get('PORTFOLIO_BASE_URL','http://127.0.0.1:4199')
out=Path(os.environ.get('PORTFOLIO_TEST_OUTPUT','test-results'));out.mkdir(parents=True,exist_ok=True)
routes=['/','/about','/skills','/projects','/experience','/resume','/github','/contact','/services','/docs','/projects/slack-ai-agent','/projects/logiforge','/projects/workspace-hrms','/projects/enterprise-os']
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('BROWSER_EXECUTABLE') or None,args=['--disable-dev-shm-usage'])
 failures=[];passed=0
 for width,height in [(1440,900),(1363,936),(768,1024),(390,844)]:
  page=browser.new_page(viewport={'width':width,'height':height},device_scale_factor=1,reduced_motion='reduce')
  page.on('pageerror',lambda err: failures.append(str(err)))
  # Only simulate GitHub data failure for repeatable local UI tests, independent of provider uptime.
  page.route('https://api.github.com/**',lambda route:route.fulfill(status=503,body='{}',content_type='application/json'))
  for route in routes:
   r=page.goto(base+route,wait_until='networkidle')
   assert r.status==200,(route,r.status)
   expect(page.locator('main h1').first).to_be_visible()
   assert page.locator('main').inner_text().strip(),route
   assert page.locator('main').inner_text().strip().find('Page Not Found')==-1,route
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'),(route,width,page.evaluate('document.documentElement.scrollWidth'))
   if width>=1200:
    assert page.locator('nav.navbar-luxury a',has_text='Contact').first.bounding_box()['x'] < width,(route,width,'clipped navigation')
   if route in ['/','/projects','/projects/slack-ai-agent','/contact'] and width in [1440,390]:
    page.screenshot(path=str(out/f"{route.strip('/').replace('/','-') or 'home'}-{width}.png"),full_page=(route!='/'))
   passed+=1
  page.goto(base+'/projects')
  page.get_by_role('button',name='Learning archive',exact=False).click(); assert page.get_by_role('status').inner_text()=='27 projects shown'
  page.get_by_label('Search projects').fill('Weather App');assert page.get_by_role('status').inner_text()=='1 projects shown'
  page.goto(base+'/contact');page.get_by_label('Name',exact=True).fill('Test Visitor');page.get_by_label('Email',exact=True).fill('test@example.com');page.get_by_label('Subject').fill('Portfolio enquiry');page.get_by_label('Message',exact=True).fill('Example message')
  page.get_by_role('button',name='Prepare email draft').click();assert 'Nothing has been sent yet' in page.get_by_role('status').inner_text()
  assert page.get_by_role('link',name='Open email app').get_attribute('href').startswith('mailto:')
  assert page.get_by_role('link',name='LinkedIn',exact=True).get_attribute('href')=='https://www.linkedin.com/in/vijay-kumar-6b9827311/'
  assert page.locator('main').get_by_role('link',name='GitHub',exact=True).get_attribute('href')=='https://github.com/Vijay07012006'
  # Intercept the exact hosted POST; no provider email or test submission occurs locally.
  submitted=[]
  def mock_provider(route):
   submitted.append((route.request.method, parse_qs(route.request.post_data or '')))
   route.fulfill(status=200,content_type='text/html',body='<html><body>Mock provider receipt — not sent</body></html>')
  page.route('https://formspree.io/f/mbgyqroy',mock_provider)
  page.get_by_label('Message',exact=True).fill('   ');page.get_by_role('button',name='Send message',exact=True).click();assert not submitted;assert 'Please enter a valid' in page.get_by_role('status').inner_text()
  page.get_by_label('Message',exact=True).fill('Example direct message');page.get_by_role('button',name='Send message',exact=True).click();page.wait_for_url('https://formspree.io/f/mbgyqroy');assert len(submitted)==1
  assert submitted[0][0]=='POST' and submitted[0][1]=={'name':['Test Visitor'],'email':['test@example.com'],'subject':['Portfolio enquiry'],'message':['Example direct message']}
  assert 'Mock provider receipt' in page.locator('body').inner_text()
  if width<1200:
   page.goto(base+'/'); page.get_by_role('button',name='Toggle navigation').click();assert page.get_by_role('navigation').first.get_by_role('link',name='Contact').is_visible()
   page.get_by_role('navigation').first.get_by_role('link',name='Contact').click();assert page.url.endswith('/contact');expect(page.get_by_role('button',name='Toggle navigation')).to_have_attribute('aria-expanded','false')
  page.close()
 assert not failures,failures
 print(f'PASS {passed} route/viewport checks; 4 search, 4 contact draft, 4 blocked invalid and 4 mocked direct POST, 2 mobile-menu flows; no uncaught page errors.')
 browser.close()
