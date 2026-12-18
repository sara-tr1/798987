// صفحة التواصل فقط، لأن باقي الصفحات لا تحتوي هذا النموذج.
const form = document.getElementById("inquiry");
if (form) {
  const product = document.getElementById("product");
  const qty = document.getElementById("qty");
  // اختيار العنصر تلقائياً عند الانتقال من بطاقة في الرئيسية.
  const item = new URLSearchParams(location.search).get("item");
  if ([...product.options].some(option => option.value === item)) {
    product.value = item;
  }
  // تنسيق العملة ثم تحديث الصورة والسعر والإجمالي.
  const money = value => value.toLocaleString("en-US") + " د.ع";
  function update() {
    const option = product.options[product.selectedIndex];
    const unit = Number(option.dataset.price);
    const count = Math.max(1, Number(qty.value) || 1);
    document.getElementById("chosen").textContent = option.text;
    document.getElementById("preview").src = "images/" + option.dataset.img;
    document.getElementById("price").textContent = money(unit);
    document.getElementById("total").textContent = money(unit * count);
    document.getElementById("result").textContent = "";
  }
  product.addEventListener("change", update);
  qty.addEventListener("input", update);
  update(); // عرض السعر بمجرد فتح الصفحة.
  form.addEventListener("submit", event => {
    event.preventDefault(); // منع إرسال البيانات فعلياً.
    if (!form.checkValidity()) { form.reportValidity(); return; }
    document.getElementById("result").textContent =
      "تم إنشاء قسيمة تعليمية " + document.getElementById("total").textContent + "، لا يوجد طلب فعلي.";
  });
}
