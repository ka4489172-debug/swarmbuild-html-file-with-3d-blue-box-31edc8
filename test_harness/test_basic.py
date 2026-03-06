import pytest
from selenium import webdriver
from selenium.webdriver.common.action_chains import ActionChains

@pytest.fixture
def browser():
    driver = webdriver.Chrome()
    yield driver
    driver.quit()

@pytest.mark.parametrize('device', ['desktop', 'mobile'])
def test_box_movement(browser, device):
    if device == 'mobile':
        browser.set_window_size(375, 812)  # iPhone X size
    else:
        browser.set_window_size(1920, 1080)  # Desktop size
    
    browser.get('file:///path/to/your/html/file.html')
    box = browser.find_element_by_id('green-box')
    initial_position = box.location
    
    action = ActionChains(browser)
    action.drag_and_drop_by_offset(box, 100, 100).perform()
    new_position = box.location
    
    assert new_position['x'] == initial_position['x'] + 100
    assert new_position['y'] == initial_position['y'] + 100