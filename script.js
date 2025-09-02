const prdpre = document.getElementById("prdPreview");
const prdsp = document.querySelector(".prdClose");
const prdimg = document.querySelector(".prdImg");
const prdh = document.querySelector(".prdHead");
const prdPrice = document.querySelector(".prdPrice");

document.querySelectorAll(".prd").forEach(prd => {
  prd.addEventListener("click", () => {
    const img = prd.querySelector("img").src;
    const head = prd.querySelector("h3").textContent;
    const para = prd.querySelector("p").textContent;

    prdimg.src = img;
    prdh.textContent = head;
    prdPrice.textContent = para;

    prdpre.style.display = "flex";
  });
});
prdsp.addEventListener("click", () => {
  prdpre.style.display = "none";
})