from urllib.parse import quote
import pytest
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

HTML = """<button id="load">Load catalog</button><p role="status"
id="status">Idle</p><script>
document.querySelector('#load').onclick=()=>{
document.querySelector('#status').textContent='Loading';
setTimeout(()=>document.querySelector('#status').textContent='Catalog ready',100);
};
</script>"""


@pytest.fixture
def driver():
    options = Options()
    options.add_argument("--headless=new")
    browser = webdriver.Chrome(options=options)
    try:
        browser.get("data:text/html;charset=utf-8," + quote(HTML))
        yield browser
    finally:
        browser.quit()


def test_dynamic_content(driver):
    wait = WebDriverWait(driver, 5)
    status = (By.ID, "status")
    assert driver.find_element(*status).text == "Idle"
    wait.until(EC.element_to_be_clickable((By.ID, "load"))).click()
    assert wait.until(EC.text_to_be_present_in_element(status, "Catalog ready"))
    assert driver.find_element(*status).text == "Catalog ready"
