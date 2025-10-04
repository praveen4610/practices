await page.goto("https://letcode.in/dropdowns");
    const fruits = page.locator("//select[@id='fruits']");
    await fruits.selectOption({value:"1"});
    const selectedfruit = await fruits.locator("option:checked").textContent();
    console.log(selectedfruit)
    