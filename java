const issues = Array.from(document.querySelectorAll('a[href*="/issues/"]'))
  .filter(a => a.innerText.trim() && !a.innerText.includes('View all issues'))
  .map(a => ({
    title: a.innerText.trim(),
    url: a.href
  }));

console.table(issues);
