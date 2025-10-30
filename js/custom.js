const btn = () => {
  const list = document.querySelector(".sec-banner__list");
  const btn = document.querySelector(".sec-banner__btn");

  function fadeOut(el, dur = 500) {
    el.style.transition = `opacity ${dur}ms ease`;
    el.style.opacity = "1";
    requestAnimationFrame(() => {
      el.style.opacity = "0";
      el.addEventListener(
        "transitionend",
        () => {
          el.style.display = "none";
        },
        { once: true }
      );
    });
  }

  function fadeIn(el, dur = 1000) {
    el.style.display = "flex";
    el.style.opacity = "0";
    el.style.transition = `opacity ${dur}ms ease`;
    requestAnimationFrame(() => {
      el.style.opacity = "1";
    });
  }

  btn.addEventListener("click", () => {
    const hidden = getComputedStyle(list).display === "none";
    hidden ? fadeIn(list) : fadeOut(list);
    btn.textContent = hidden ? "Ẩn nội dung" : "Hiện nội dung";
  });
};
btn();
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value.trim();

  if (name === "") {
    alert("Name không được để trống!");
    document.getElementById("name").focus();
    return false;
  }

  if (email === "") {
    alert("Email không được để trống!");
    document.getElementById("email").focus();
    return false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert(
      'Email đúng định dạng (chứa ký tự "@" và chứa các ký tự "." Tên miền)'
    );
    document.getElementById("email").focus();
    return false;
  }

  if (subject === "") {
    alert("Subject không được để trống!");
    document.getElementById("subject").focus();
    return false;
  }

  if (message === "") {
    alert("Message không được để trống!");
    document.getElementById("message").focus();
    return false;
  }

  alert("Form đã được gửi thành công!");
  return true;
}
