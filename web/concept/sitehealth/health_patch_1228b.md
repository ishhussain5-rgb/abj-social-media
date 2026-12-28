# Checker, 28 Dec 2026 (afternoon): time slow pages twice
In 347729303: `async function renderPage(P){` renamed to `async function renderOnce(P){`, and a new renderPage in front of it that
loads a page again when the first load took over 5 s and keeps the quicker reading (Cambourne read 8.8 s once, 0.5 s every time after).
Tag retime-20261228.
