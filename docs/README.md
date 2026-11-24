expect(valor).toBe(...) → comparação imediata, sem await.
await expect(locator).toBeVisible() → aguarda a condição na interface.
await expect(page).toHaveURL(...) → aguarda a URL esperada.

# ---------------------------------------------------

# Promise

# ---------------------------------------------------

Uma Promise não significa que não temos certeza se algo vai retornar.
Significa que o resultado ainda não está disponível naquele momento.

const response = await getAPIResponse();

if (response !== 200) {
throw new Error("Response different than 200");
}

# -------------------------------------------------------------------------------

# Guarde esta distinção: isVisible() consulta; toBeVisible() verifica e aguarda.

# -------------------------------------------------------------------------------

# retorna true or false, nao espera

const visible = await page.getByText("Login successful").isVisible();
expect(visible).toBe(true);

# respeita o timeout

await expect(page.getByText("Login successful")).toBeVisible();

# -------------------------------------------------------------------------------

# getByRole

# -------------------------------------------------------------------------------

Melhor a primeira opcao:

1. page.getByRole("button", { name: "Submit" });
2. page.locator(".submit-button");

preferimos locators semânticos porque tendem a ser mais resilientes a mudanças de implementação e representam melhor a experiência do usuário.

const buttonDelete = page.getByRole("button", { name: "Delete" });
IMPORTANTE: O Playwright não procura imediatamente o elemento no DOM. Ele cria um Locator, ou seja, 
uma referência que será utilizada posteriormente para localizar o elemento.

# -------------------------------------------------------------------------------

# toHaveCount nth

# -------------------------------------------------------------------------------

await expect(page.locator(".search-result")).toHaveCount(5);

for (let i = 0; i < 5; i++) {
await expect(
page.locator(".search-result").nth(i)
).toBeVisible();
}

# -------------------------------------------------------------------------------

# toHaveAttribute

# -------------------------------------------------------------------------------

await expect(
page.getByRole("link", { name: "Dashboard" })
).toHaveAttribute("href", "/dashboard");
