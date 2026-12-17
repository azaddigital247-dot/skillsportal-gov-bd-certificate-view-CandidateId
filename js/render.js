/* Renderer: eta change korar dorkar nei. Shob data js/config.js theke ashe. */
function renderCertificate() {
  const C = CONFIG;
  const page = document.getElementById("page");
  page.innerHTML = "";
  const px = v => v + "px";

  const el = (tag, css = {}, text) => {
    const e = document.createElement(tag);
    Object.assign(e.style, css);
    if (text !== undefined) e.textContent = text;
    return e;
  };

  page.style.width = "95%";
  page.style.height = px(C.page.height);
  page.style.background = C.page.background;
  page.style.fontFamily = C.page.fontFamily;

  // Logos
  C.logos.forEach(l => {
    const box = el("div", {
      top: px(l.top), width: px(l.width), height: px(l.height),
      border: l.src ? "none" : "1px dashed " + l.borderColor,
      fontSize: px(l.fontSize), color: l.color
    });
    box.className = "logo";
    if (l.left !== undefined) box.style.left = px(l.left);
    if (l.right !== undefined) box.style.right = px(l.right);
    if (l.src) {
      const img = el("img");
      img.src = l.src;
      img.alt = l.label;
      box.appendChild(img);
    } else {
      box.textContent = l.label;
    }
    page.appendChild(box);
  });

  // Header, title, student text
  [...C.header, ...C.title, ...C.student].forEach(t => {
    const d = el("div", {
      top: px(t.top), fontSize: px(t.size), color: t.color,
      fontWeight: t.weight, fontStyle: t.style, textAlign: t.align
    }, t.text);
    d.className = "block";
    page.appendChild(d);
  });

  // Competencies
  const k = C.competencies;
  const list = el("div", { top: px(k.top), left: px(k.left), right: px(k.left) });
  list.className = "block";
  list.appendChild(el("div", {
    fontSize: px(k.introSize), color: k.introColor, fontWeight: k.introWeight,
    fontStyle: k.introStyle, marginBottom: px(k.introGap)
  }, k.introText));

  k.items.forEach(txt => {
    const row = el("div", { height: px(k.itemGap) });
    row.className = "row";
    const box = el("span", {
      width: px(k.checkBoxSize), height: px(k.checkBoxSize),
      border: k.checkBorderWidth + "px solid " + k.checkBorderColor,
      borderRadius: px(k.checkRadius), fontSize: px(k.checkSize),
      color: k.checkColor, marginRight: px(k.textGap)
    }, k.checkSymbol);
    box.className = "box";
    row.appendChild(box);
    row.appendChild(el("span", {
      fontSize: px(k.itemSize), color: k.itemColor,
      fontWeight: k.itemWeight, fontStyle: k.itemStyle
    }, txt));
    list.appendChild(row);
  });
  page.appendChild(list);

  
// Footers
const footer = (cfg, css, isLeft = false) => {
  const d = el("div", Object.assign({
    position: "absolute",
    top: px(cfg.top)
  }, css));

  cfg.lines.forEach((l, i) => {
    const row = el("div", {
      fontSize: px(l.size),
      color: l.color,
      fontWeight: l.weight,
      fontStyle: l.style,
      marginTop: i ? px(cfg.gap) : "0"
    });

    if (isLeft && l.text.includes(":")) {
      row.className = "footer-left-row";

      const index = l.text.indexOf(":");
      const label = l.text.slice(0, index).trim();
      const value = l.text.slice(index + 1).trim();

      row.appendChild(el("span", {}, label));
      row.appendChild(el("span", {}, ":"));
      row.appendChild(el("span", {}, value));
    } else {
      row.textContent = l.text;
    }

    d.appendChild(row);
  });

  page.appendChild(d);
};

footer(C.footerLeft, {
  left: px(C.footerLeft.left)
}, true);

footer(C.footerRight, {
  right: px(C.footerRight.right),
  width: px(C.footerRight.width),
  textAlign: C.footerRight.align
}); 
}

