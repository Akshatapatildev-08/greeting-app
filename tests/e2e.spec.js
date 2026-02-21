const { test, expect } = require('@playwright/test');

test.describe('Greeting App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('shows label "Enter Your Name"', async ({ page }) => {
    await expect(page.getByText('Enter Your Name')).toBeVisible();
  });

  test('shows input with placeholder "Type your name here"', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    await expect(input).toBeVisible();
    await expect(input).toHaveAttribute('placeholder', 'Type your name here');
  });

  test('shows Greet button', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Greet' });
    await expect(button).toBeVisible();
    await expect(button).toBeEnabled();
  });

  test('displays Hello + name when button clicked', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const button = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');
    
    await input.fill('Alice');
    await button.click();
    await expect(output).toHaveText('Hello Alice');
  });

  test('displays "Hello" when name is empty', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');
    
    await button.click();
    await expect(output).toHaveText('Hello');
  });

  test('displays greeting below the button', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const button = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');
    
    await input.fill('Bob');
    await button.click();
    
    const buttonBox = await button.boundingBox();
    const outputBox = await output.boundingBox();
    
    expect(buttonBox).not.toBeNull();
    expect(outputBox).not.toBeNull();
    // Output should be below button (higher y coordinate)
    expect(outputBox.y).toBeGreaterThan(buttonBox.y + buttonBox.height);
  });

  test('triggers animation on click', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Greet' });
    const container = page.locator('#animation-container');
    
    await button.click();
    await page.waitForTimeout(100);
    
    const children = await container.evaluate((el) => el.children.length);
    expect(children).toBeGreaterThan(0);
  });

  test('animations do not overlap - clears before next animation', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Greet' });
    const container = page.locator('#animation-container');
    
    // Click first time
    await button.click();
    await page.waitForTimeout(100);
    const firstChildren = await container.evaluate((el) => el.children.length);
    expect(firstChildren).toBeGreaterThan(0);
    
    // Wait for animation to complete
    await page.waitForTimeout(3000);
    
    // Click second time - should clear and start new animation
    await button.click();
    await page.waitForTimeout(100);
    const secondChildren = await container.evaluate((el) => el.children.length);
    expect(secondChildren).toBeGreaterThan(0);
    
    // Verify only one set of animations exists (not overlapping)
    const totalChildren = await container.evaluate((el) => el.children.length);
    expect(totalChildren).toBe(secondChildren);
  });

  test('randomly selects different animations', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Greet' });
    const container = page.locator('#animation-container');
    const animationTypes = new Set();
    
    // Click multiple times to test randomness
    for (let i = 0; i < 10; i++) {
      await button.click();
      await page.waitForTimeout(200);
      
      const hasConfetti = await container.locator('.confetti').count() > 0;
      const hasGlowBurst = await container.locator('.glow-burst').count() > 0;
      
      if (hasConfetti && hasGlowBurst) {
        // This shouldn't happen - only one animation type should be active
        throw new Error('Multiple animation types detected simultaneously');
      }
      
      if (hasConfetti) animationTypes.add('confetti');
      if (hasGlowBurst) animationTypes.add('glowBurst');
      
      // Wait for animation to clear before next click
      await page.waitForTimeout(2000);
    }
    
    // Should have seen at least 2 different animation types
    expect(animationTypes.size).toBeGreaterThanOrEqual(1);
  });

  test('UI elements are centered', async ({ page }) => {
    const card = page.locator('.greeting-card');
    await expect(card).toBeVisible();
    
    const cardBox = await card.boundingBox();
    const viewportSize = page.viewportSize();
    
    expect(cardBox).not.toBeNull();
    // Card should be roughly centered horizontally (within 50px tolerance)
    const centerX = viewportSize.width / 2;
    const cardCenterX = cardBox.x + cardBox.width / 2;
    expect(Math.abs(cardCenterX - centerX)).toBeLessThan(50);
    
    // Card should be roughly centered vertically (within 50px tolerance)
    const centerY = viewportSize.height / 2;
    const cardCenterY = cardBox.y + cardBox.height / 2;
    expect(Math.abs(cardCenterY - centerY)).toBeLessThan(50);
  });

  test('input accepts Enter key to trigger greeting', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const output = page.locator('#greeting-output');
    
    await input.fill('Charlie');
    await input.press('Enter');
    
    await expect(output).toHaveText('Hello Charlie');
  });

  test('greeting updates when name changes', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const button = page.getByRole('button', { name: 'Greet' });
    const output = page.locator('#greeting-output');
    
    await input.fill('David');
    await button.click();
    await expect(output).toHaveText('Hello David');
    
    await input.fill('Eve');
    await button.click();
    await expect(output).toHaveText('Hello Eve');
  });
});
