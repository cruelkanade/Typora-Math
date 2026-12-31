# Typora-Math

OneLight 浅色主题的数学笔记扩展 · 0.1.3 整合版

使用普通 Markdown 引用和标题链接保存内容。其他编辑器可读取原文，但可能显示链接。无需第三方插件框架。未附带 Typora、OneLight、字体或个人笔记。

## 方式一 · 仅样式

1. 在 Typora 偏好设置 → 外观中打开主题文件夹，退出 Typora。
2. 将 onelight.user.css 放在 onelight.css 旁边。如果已有自定义文件，先备份到别处，再将新样式追加到文件末尾。已有 0.1.2 完整样式的用户无需重复追加。
3. 重启并选择 OneLight，打开 examples.md，复制任意模板。行内公式需要启用内联数学。无需 Python，不修改程序目录。

~~~md
> [证明](#proof)
>
> 在此输入证明过程。
~~~

证明末尾显示空心方块。标题无自动编号，保留各类配色。要求浏览器内核支持 CSS :has()。

## 方式二 · 完整交互

先完成方式一。完全退出 Typora，在解压目录中打开终端，使用 Python 3.10+。保持 setup.py 与 typora-math.js 同目录。参数是包含 window.html 的 resources 目录，请按实际位置调整。

Windows PowerShell

~~~powershell
python .\setup.py "D:\Typora\Typora\resources"
~~~

Ubuntu 常见路径

~~~sh
python3 ./setup.py /usr/share/typora/resources
~~~

这是非官方扩展，会在程序目录备份 window.html 并加入本地 JavaScript。仅适用于可写的展开目录。请审阅代码后再授权写入，不要关闭安全校验。仅识别已知入口，未知版本会停止。升级 Typora 后可能需要重新安装。已安装 0.1.2 可直接保留现状，交互脚本一致。

在空白正文段落右键悬停“数学环境”，或按 Ctrl+Alt+M。也可输入下列命令后按半角空格。Alt + 单击标题临时折叠，Esc 关闭菜单。右键入口独立于“插入”。导出前建议展开并预览。

|环境|命令|环境|命令|
|---|---|---|---|
|定义|/def|证明|/pf|
|公理|/axiom|例题|/ex|
|定理|/thm|解答|/sol|
|引理|/lem|反例|/cex|
|命题|/prop|注记|/rem|
|推论|/cor|猜想|/conj|

## 卸载

关闭 Typora，在原安装命令末尾添加 --remove，移除脚本及引用。样式单独恢复原备份或删除本次新增的 CSS。保留备份，避免用旧 window.html 覆盖更新后的程序。

## 版本记录与验证范围

- 0.1.0 引入 12 种数学环境、快捷输入与折叠。
- 0.1.1 增加悬停、边缘换向及延迟关闭，移除编号和链接装饰。
- 0.1.2 菜单改用中文标签和统一配色，读取主菜单字体、行高及阴影。
- 0.1.3 合并发布文件，可直接安装，识别已知旧版 JS。未改变 0.1.2 交互逻辑。

Windows Typora 1.14.18 上已有旧版菜单和悬停截图反馈。整合版仅做模拟资源目录测试和 JS 语法检查，未完成 Windows 或 Ubuntu 桌面端实测。
