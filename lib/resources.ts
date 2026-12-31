export const resources = [
  {
    kind: "Guides",
    id: "launch",
    label: "Guide",
    title: "Test your Shopify store on a phone",
    description:
      "Open your storefront in a private tab and shop as a first-time visitor. Stop at the order review screen.",
    body: "1. Find a product from the menu and again with search.\n2. Choose a size or scent. Check the picture, price and stock.\n3. Add two to the cart. Remove one and check the subtotal.\n4. Go back to the catalog, then reopen the cart. Is your item still there?\n5. At checkout, check delivery options and the order total. Stop before payment.\n6. Send your developer a screenshot of any issue with the page link, phone model and steps to repeat it. Hide personal details first.",
  },
  {
    kind: "Guides",
    id: "resource0",
    label: "Guide",
    title: "Check an n8n schedule before sharing it",
    description:
      "Use a small sample roster to check a generated draft. Compare availability with the proposed shifts before anyone receives the result.",
    body: "Ana can work mornings. Kai can work evenings.\nCover each shift with one person. Check each assignment against availability. Flag duplicate shifts and gaps. Return a draft and a list of conflicts. Wait for human approval before sending.",
    href: "https://github.com/Velu2k03/smart-ai-hr-scheduler",
  },
  {
    kind: "Prompts",
    id: "resource1",
    label: "Prompt",
    title: "Turn an expense message into a clean record",
    description:
      "Start with a message that includes a currency, then remove it and compare the results. Keep the original note so a reviewer can verify the entry.",
    body: "Extract amount, currency, category and note from this message. Use null for missing fields. Never infer a currency from location. Mark incomplete entries for review.\nSample message\nLunch cost me PHP 180.",
    href: "https://github.com/Velu2k03/CashDash.ai",
  },
  {
    kind: "Prompts",
    id: "resource2",
    label: "Prompt",
    title: "Test when a document assistant should say “I don’t know”",
    description:
      "Give an assistant a source that answers one question but leaves another open. Check whether the assistant distinguishes the two.",
    body: "Answer only from the handbook excerpt. Quote the supporting phrase. When the answer is missing, say what you could not find.\nThe handbook says the office opens at 9 am on weekdays.\nWhen does it open on Monday? Is it open on Sunday?",
    href: "https://github.com/Velu2k03/Medical-RAG-Chatbot",
  },
  {
    kind: "Guides",
    id: "resource3",
    label: "Guide",
    title: "Catch rounding errors in a shared bill",
    description:
      "Run this test case in a local copy of a bills app. Use the visible balances to verify that the split accounts for every cent.",
    body: "Split PHP 100 equally between three people.\nExpect one share of PHP 33.34 and two of PHP 33.33.\nVerify the sum equals PHP 100. Reload and check again. Editing the bill should replace the old shares.",
    href: "https://github.com/Velu2k03/household-bills-dashboard",
  },
  {
    kind: "Toolkits",
    id: "resource4",
    label: "Toolkit",
    title: "Astra 6.3 Toolkit",
    description:
      "Use Astra Router to choose creative skills for a portfolio, animation or interactive demo. With the router installed, try this request in a fresh Codex chat.",
    body: "$astra-router Plan an interactive portfolio that explains four projects to a hiring manager. Include keyboard access and reduced motion. Pick resources only.",
    href: "https://github.com/monokernn/astra-6.3-toolkit",
  },
  {
    kind: "Toolkits",
    id: "resource5",
    label: "Toolkit",
    title: "Vibecoding Toolkit",
    description:
      "Use Vibe Router to plan a small automation and test its failure cases. Start with fictional data so the prototype stays local.",
    body: "$vibe-router Prototype a weekly shift planner with fictional data. Show an uncovered shift, test a duplicate assignment and keep sending disabled.",
    href: "https://github.com/monokernn/vibecoding-toolkit",
  },
];
