(function () {
  // 自定义背景：优先使用 source/img/bg.webp，缺失时回退到主题自带 default.png
  // 只在存在 #web_bg 容器时运行，避免重复注入造成多次绑定
  var bg = document.getElementById('web_bg');
  if (!bg) return;
  if (bg.dataset.bound === 'true') return;
  bg.dataset.bound = 'true';

  var candidates = ['/img/bg.webp', '/img/default.png'];
  var index = 0;

  function tryLoad() {
    if (index >= candidates.length) return;
    var url = candidates[index++];
    var probe = new Image();
    probe.onload = function () {
      bg.style.backgroundImage = 'url("' + url + '")';
      bg.style.position = 'fixed';
      bg.style.top = '0';
      bg.style.left = '0';
      bg.style.width = '100%';
      bg.style.height = '100%';
      bg.style.zIndex = '-1';
      bg.style.backgroundSize = 'cover';
      bg.style.backgroundPosition = 'center';
      bg.style.backgroundAttachment = 'fixed';
    };
    probe.onerror = tryLoad;
    probe.src = url;
  }

  tryLoad();
})();
