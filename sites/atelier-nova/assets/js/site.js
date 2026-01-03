(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme");
  const header = document.querySelector("[data-elevate]");
  const menuBtn = document.getElementById("menu");
  const drawer = document.getElementById("drawer");
  const closeBtn = document.getElementById("close");
  const backdrop = document.getElementById("backdrop");
  let lastFocus = null;

  // theme
  const stored = (() => {
    try {
      return localStorage.getItem("theme");
    } catch {
      return null;
    }
  })();
  const prefersLight =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  root.dataset.theme = stored || (prefersLight ? "light" : "dark");

  const setTheme = (t) => {
    root.dataset.theme = t;
    try {
      localStorage.setItem("theme", t);
    } catch {
      // ignore
    }
  };

  themeBtn?.addEventListener("click", () => {
    setTheme(root.dataset.theme === "light" ? "dark" : "light");
  });

  // header shadow on scroll
  const onScroll = () => {
    const y = window.scrollY || 0;
    if (!header) return;
    header.dataset.shadow = y > 8 ? "1" : "0";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // mobile drawer
  const setDrawer = (open) => {
    if (!drawer || !menuBtn) return;
    drawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      lastFocus = document.activeElement;
      closeBtn?.focus();
    } else if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
      lastFocus = null;
    }
  };

  menuBtn?.addEventListener("click", () => setDrawer(true));
  closeBtn?.addEventListener("click", () => setDrawer(false));
  backdrop?.addEventListener("click", () => setDrawer(false));

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawer(false);
  });

  drawer?.querySelectorAll("a[href^='#']").forEach((a) => {
    a.addEventListener("click", () => setDrawer(false));
  });

  // demo form validation (no submit)
  const form = document.getElementById("form");
  if (form) {
    const fields = [
      { id: "name", msg: "お名前を入力してください。" },
      { id: "email", msg: "メールアドレスを入力してください。" },
      { id: "type", msg: "相談内容を選択してください。" },
      { id: "msg", msg: "メッセージを入力してください。" },
    ];

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const setError = (id, text) => {
      const el = document.getElementById(`e-${id}`);
      if (el) el.textContent = text || "";
    };

    const validate = () => {
      let ok = true;
      for (const f of fields) {
        const input = document.getElementById(f.id);
        const val = (input?.value || "").trim();
        if (!val) {
          setError(f.id, f.msg);
          ok = false;
          continue;
        }
        if (f.id === "email" && !emailRe.test(val)) {
          setError("email", "メールアドレスの形式を確認してください。");
          ok = false;
          continue;
        }
        setError(f.id, "");
      }
      return ok;
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = validate();
      if (ok) {
        alert("デモのため送信は行いません。入力内容はOKです。");
      }
    });

    form.addEventListener("input", (e) => {
      const t = e.target;
      if (!(t instanceof HTMLElement)) return;
      const id = t.getAttribute("id");
      if (!id) return;
      if (id === "email") {
        const v = (t.value || "").trim();
        if (!v) return setError("email", "");
        return setError("email", emailRe.test(v) ? "" : "形式が不正です。");
      }
      setError(id, "");
    });
  }
})();

