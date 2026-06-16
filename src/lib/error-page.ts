export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #4b5563; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #111; color: #fff; }
      .secondary { background: #fff; color: #111; border-color: #d1d5db; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1 id="title">This page did not load</h1>
      <p id="body">Something went wrong. You can try again or return to the home page.</p>
      <div class="actions">
        <button id="retry" class="primary" onclick="location.reload()">Try again</button>
        <a id="home" class="secondary" href="/">Go home</a>
      </div>
    </div>
    <script>
      (function () {
        var lang = localStorage.getItem("i18nextLng") || "en";
        var rtl = lang === "fa" || lang === "ar";
        var copies = {
          fa: {
            title: "این صفحه بارگذاری نشد",
            body: "مشکلی پیش آمده است. می‌توانید دوباره تلاش کنید یا به صفحه اصلی برگردید.",
            retry: "تلاش دوباره",
            home: "بازگشت به خانه"
          },
          ar: {
            title: "تعذر تحميل هذه الصفحة",
            body: "حدثت مشكلة. يمكنك المحاولة مرة أخرى أو العودة إلى الصفحة الرئيسية.",
            retry: "حاول مرة أخرى",
            home: "العودة إلى الرئيسية"
          },
          en: {
            title: "This page did not load",
            body: "Something went wrong. You can try again or return to the home page.",
            retry: "Try again",
            home: "Go home"
          }
        };
        var copy = copies[lang] || copies.en;
        document.documentElement.lang = lang;
        document.documentElement.dir = rtl ? "rtl" : "ltr";
        document.getElementById("title").textContent = copy.title;
        document.getElementById("body").textContent = copy.body;
        document.getElementById("retry").textContent = copy.retry;
        document.getElementById("home").textContent = copy.home;
      })();
    </script>
  </body>
</html>`;
}
