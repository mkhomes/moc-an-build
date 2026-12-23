window.MK_IMG = {
  "img_01": "/assets/projects/img_01.webp",
  "img_02": "/assets/projects/img_02.webp",
  "img_03": "/assets/projects/img_03.webp",
  "img_04": "/assets/projects/img_04.webp",
  "img_05": "/assets/projects/img_05.webp",
  "img_06": "/assets/projects/img_06.webp",
  "img_07": "/assets/projects/img_07.webp",
  "img_08": "/assets/projects/img_08.webp",
  "img_09": "/assets/projects/img_09.webp",
  "img_10": "/assets/projects/img_10.webp",
  "img_11": "/assets/projects/img_11.webp",
  "img_12": "/assets/projects/img_12.webp",
  "img_13": "/assets/projects/img_13.webp",
  "img_14": "/assets/projects/img_14.webp",
  "img_15": "/assets/projects/img_15.webp",
  "img_16": "/assets/projects/img_16.webp",
  "img_17": "/assets/projects/img_17.webp",
  "img_18": "/assets/projects/img_18.webp",
  "img_19": "/assets/projects/img_19.webp",
  "img_20": "/assets/projects/img_20.webp",
  "img_21": "/assets/projects/img_21.webp",
  "img_22": "/assets/projects/img_22.webp",
  "img_23": "/assets/projects/img_23.webp",
  "img_24": "/assets/projects/img_24.webp",
  "img_25": "/assets/projects/img_25.webp",
  "img_26": "/assets/projects/img_26.webp",
  "img_27": "/assets/projects/img_27.webp",
  "img_28": "/assets/projects/img_28.webp",
  "img_29": "/assets/projects/img_29.webp",
  "img_30": "/assets/projects/img_30.webp",
  "img_31": "/assets/projects/img_31.webp",
  "img_32": "/assets/projects/img_32.webp",
  "img_33": "/assets/projects/img_33.webp",
  "img_34": "/assets/projects/img_34.webp",
  "img_35": "/assets/projects/img_35.webp",
  "img_36": "/assets/projects/img_36.webp",
  "img_37": "/assets/projects/img_37.webp",
  "img_38": "/assets/projects/img_38.webp",
  "img_39": "/assets/projects/img_39.webp",
  "img_40": "/assets/projects/img_40.webp",
  "img_41": "/assets/projects/img_41.webp",
  "img_42": "/assets/projects/img_42.webp",
  "img_43": "/assets/projects/img_43.webp",
  "img_44": "/assets/projects/img_44.webp",
  "img_45": "/assets/projects/img_45.webp",
  "img_46": "/assets/projects/img_46.webp",
  "img_47": "/assets/projects/img_47.webp",
  "img_48": "/assets/projects/img_48.webp",
  "img_49": "/assets/projects/img_49.webp",
  "img_50": "/assets/projects/img_50.webp",
  "img_51": "/assets/projects/img_51.webp",
  "img_52": "/assets/projects/img_52.webp",
  "img_53": "/assets/projects/img_53.webp",
  "img_54": "/assets/projects/img_54.webp",
  "img_55": "/assets/projects/img_55.webp",
  "img_56": "/assets/projects/img_56.webp"
};
(function(){
  function hydrate(){
    if(!window.MK_IMG) return;
    document.querySelectorAll("img[data-mk-img]").forEach(function(el){
      var k = el.getAttribute("data-mk-img");
      if(window.MK_IMG[k]){
        el.decoding = "async";
        el.loading = el.id === "hero-img" ? "eager" : "lazy";
        el.src = window.MK_IMG[k];
      }
    });
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", hydrate);
  else hydrate();
})();
