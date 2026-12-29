import { expect, test } from '@playwright/test';

test.describe('Interactive Architecture, Controls & Proof Labs', () => {
  test('Hero 3D Product Stage switches between ABAplay, LuminiPsi and Ecosystem cleanly', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const stageTabs = page
      .getByRole('tablist', { name: /Vitrine de produtos em destaque|Featured product stage/i })
      .first();
    const abaplayTab = stageTabs.getByRole('tab', { name: /ABAplay/i });
    const luminipsiTab = stageTabs.getByRole('tab', { name: /LuminiPsi/i });
    const ecosystemTab = stageTabs.getByRole('tab', { name: /Ecossistema|Ecosystem/i });

    await expect(abaplayTab).toHaveAttribute('aria-selected', 'true');
    await luminipsiTab.click();
    await expect(luminipsiTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('main')).toContainText(/12 profissionais|12 professionals|60\+ pacientes/i);

    await ecosystemTab.click();
    await expect(ecosystemTab).toHaveAttribute('aria-selected', 'true');
    const drawer = page.locator('[role="region"][aria-live="polite"]').first();
    await expect(drawer).toBeVisible();
  });

  test('Command Palette opens via header trigger or Ctrl+K on desktop, filters LuminiPsi and Resume, and closes on Escape', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Command Palette trigger is intentionally hidden on mobile (< md) per executive mobile spec');
    await page.goto('/', { waitUntil: 'networkidle' });

    // Open via desktop header icon button
    await page.getByRole('button', { name: /Buscar ou navegar|Search or jump|Comandos|Command/i }).click();

    const dialog = page.getByRole('dialog', { name: /Menu de comandos|Command palette/i });
    await expect(dialog).toBeVisible();

    const searchInput = dialog.getByRole('combobox');
    await expect(searchInput).toBeFocused();

    // Filter for LuminiPsi
    await searchInput.fill('LuminiPsi');
    await expect(dialog.getByRole('option', { name: /LuminiPsi/i }).first()).toBeVisible();

    // Filter for Resume
    await searchInput.fill('Resume');
    await expect(dialog.getByRole('option', { name: /Currículo|Resume|Résumé/i }).first()).toBeVisible();

    // Close on Escape
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    // Also verify keyboard shortcut Control+k re-opens it and Escape closes it
    await page.keyboard.press('Control+k');
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('Theme Toggle (Light default <-> Dark) and Language Toggle (PT-BR <-> EN) update DOM and persist', async ({
    page,
  }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    // Initial defaults: Warm Porcelain Atelier (light) & PT-BR
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');

    // Toggle theme to Dark (Velvet Night Studio)
    await page.getByRole('button', { name: /Alternar para tema escuro|Switch to dark theme/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    // Reload and verify persistence
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    // Toggle theme back to Light
    await page.getByRole('button', { name: /Alternar para tema claro|Switch to light theme/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    // Toggle language to EN
    const headerEnButton = page.locator('header').getByRole('button', { name: /^en$/i });
    if (await headerEnButton.isVisible()) {
      await headerEnButton.click();
    } else {
      await page.getByRole('button', { name: /Abrir menu de navegação|Open navigation menu/i }).click();
      const drawer = page.locator('#mobile-navigation-drawer');
      await expect(drawer).toBeVisible();
      await drawer.getByRole('button', { name: /^en$/i }).click();
      await page.keyboard.press('Escape');
    }

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    // Reload and verify EN locale persistence
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    // Switch back to PT-BR
    const headerPtButton = page.locator('header').getByRole('button', { name: /^pt$/i });
    if (await headerPtButton.isVisible()) {
      await headerPtButton.click();
    } else {
      await page.getByRole('button', { name: /Open navigation menu|Abrir menu de navegação/i }).click();
      const drawer = page.locator('#mobile-navigation-drawer');
      await expect(drawer).toBeVisible();
      await drawer.getByRole('button', { name: /^pt$/i }).click();
      await page.keyboard.press('Escape');
    }

    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  });

  test('Proof Lab Workbench runs all 4 executive visual-physics simulators and expandable technical drawers', async ({
    page,
  }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const labsSection = page.locator('#labs');
    await labsSection.scrollIntoViewIfNeeded();

    // 1. ConcurrencyScheduleLab (default active tab)
    const concurrencyPanel = page.locator('#proof-panel-concurrency');
    await expect(concurrencyPanel).toBeVisible();
    await concurrencyPanel
      .getByRole('button', { name: /Simular 12 requisições concorrentes|Simulate 12 concurrent/i })
      .click();
    await expect(concurrencyPanel).toContainText(/Confirmada|Confirmed/i, { timeout: 10_000 });
    await expect(concurrencyPanel).toContainText(/Bloqueada|Blocked/i, { timeout: 10_000 });

    // Open collapsible technical SQL drawer and verify real PostgreSQL exclusion constraint
    await concurrencyPanel
      .getByRole('button', { name: /Ver detalhes técnicos|View technical details/i })
      .click();
    await expect(concurrencyPanel).toContainText(/23P01|EXCLUDE USING gist/i);

    // 2. TenantIsolationLab
    await page.locator('#proof-tab-tenant').click();
    const tenantPanel = page.locator('#proof-panel-tenant');
    await expect(tenantPanel).toBeVisible();

    const clinicBBtn = tenantPanel.getByRole('button', { name: /Clínica B|Clinic B/i });
    await clinicBBtn.click();
    await expect(clinicBBtn).toHaveAttribute('aria-pressed', 'true');

    await tenantPanel
      .getByRole('button', { name: /Testar GET por ID|cross-tenant|neighbor|sonda/i })
      .click();
    await expect(tenantPanel).toContainText(/0 vazamentos|0 leaks|0 rows|404/i);

    // Open collapsible SQL/JWT drawer
    await tenantPanel
      .getByRole('button', { name: /Ver detalhes técnicos|View technical details/i })
      .click();
    await expect(tenantPanel).toContainText(/cln_b02|clinic_id/i);

    // 3. RagGuardrailLab
    await page.locator('#proof-tab-rag').click();
    const ragPanel = page.locator('#proof-panel-rag');
    await expect(ragPanel).toBeVisible();

    await ragPanel
      .getByRole('button', { name: /LuminiPsi|hipótese diagnóstica|diagnostic hypothesis/i })
      .click();
    await expect(ragPanel).toContainText(/CFP\/LGPD/i);
    await expect(ragPanel).toContainText(/Bloqueado|Blocked|Recusado|Refused/i);

    // 4. SessionRecorderDemo
    await page.locator('#proof-tab-session').click();
    const sessionPanel = page.locator('#proof-panel-session');
    await expect(sessionPanel).toBeVisible();

    await expect(sessionPanel).toContainText('75%');
    await sessionPanel
      .getByRole('button', { name: /Tentativa 5: Independente|Trial 5: Independent/i })
      .click();
    await expect(sessionPanel).toContainText('80%');
    await expect(sessionPanel).toContainText(/Domínio atingido|Mastery reached/i);
  });

  test('/systems/billing-and-ai Live Webhook Simulator handles Cross-Product No-Op and Duplicate Retry', async ({
    page,
  }) => {
    await page.goto('/systems/billing-and-ai', { waitUntil: 'networkidle' });

    const asaasSection = page.locator('#asaas-billing');
    await expect(asaasSection).toBeVisible();

    // Trigger Cross-Product Event
    await asaasSection
      .getByRole('button', { name: /Evento Cruzado|Cross-Product Event/i })
      .click();
    await expect(asaasSection).toContainText(/HTTP 200|No-Op|ignorado com segurança/i);

    // Trigger Duplicate Retry
    await asaasSection
      .getByRole('button', { name: /Reenvio Duplicado|Duplicate Retry/i })
      .click();
    await expect(asaasSection).toContainText(/Idempotência|Idempotent|1×|duplicado/i);

    // Expand technical payload drawer
    await asaasSection
      .getByRole('button', { name: /Ver payload|View payload|log técnico|technical/i })
      .click();
    await expect(asaasSection).toContainText(/event_id|UNIQUE/i);
  });

  test('/resume Focus Lens Switcher toggles between Product/Full-Stack and Applied AI lenses', async ({
    page,
  }) => {
    await page.goto('/resume', { waitUntil: 'networkidle' });

    const tablist = page.getByRole('tablist', { name: /Foco do currículo|Resume focus|Focus lens/i });
    await expect(tablist).toBeVisible();

    const fullstackTab = tablist.getByRole('tab', { name: /Produto & Full-Stack|Product & Full-Stack/i });
    const aiTab = tablist.getByRole('tab', { name: /IA Aplicada|Applied AI/i });

    await expect(fullstackTab).toHaveAttribute('aria-selected', 'true');
    await expect(aiTab).toHaveAttribute('aria-selected', 'false');

    const sheet = page.locator('article.resume-sheet');
    await expect(sheet).toContainText(/Full-Stack/i);

    // Switch to Applied AI lens
    await aiTab.click();
    await expect(aiTab).toHaveAttribute('aria-selected', 'true');
    await expect(fullstackTab).toHaveAttribute('aria-selected', 'false');
    await expect(sheet).toContainText(/Applied AI|MCP, Multi-Agentes|adaEval\.js/i);

    // Switch back to Product/Full-Stack lens
    await fullstackTab.click();
    await expect(fullstackTab).toHaveAttribute('aria-selected', 'true');
    await expect(sheet).toContainText(/TypeScript, Node\.js, React, PostgreSQL/i);
  });
});
