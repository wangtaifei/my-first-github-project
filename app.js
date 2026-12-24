(() => {
  "use strict";

  const form = document.querySelector("#chat-form");
  const input = document.querySelector("#chat-input");
  const messages = document.querySelector("#chat-messages");

  if (!form || !input || !messages) return;

  const replies = [
    {
      test: /(介绍|自我介绍|认识|打招呼)/,
      reply: "当然可以。给你一个自然、不尴尬的版本：\n\n「你好，我是王太飞，正在学习用 GitHub 记录自己的成长。我喜欢把复杂的事情拆成简单的小步骤，也很期待认识有相同好奇心的朋友。」\n\n想再活泼一点，或者用在正式场合？告诉我场景，我再帮你调整。"
    },
    {
      test: /(面试|面试官|面试时|面试用)/,
      reply: "面试版可以更突出「你能带来什么」：\n\n「你好，我是王太飞。我习惯先理解问题，再把目标拆成可以验证的小步骤。最近我在用 GitHub 从零学习版本管理和网页发布，已经完成了第一个可以公开访问的小项目。很高兴有机会和您交流。」\n\n记住：用自己的真实经历替换例子，比背模板更重要。"
    },
    {
      test: /(规划|计划|今天|三件事|安排|优先级|待办)/,
      reply: "好，我们用 10 分钟做一个「今天的三件事」：\n\n1. 必须完成：写下今天最重要的一个成果。\n2. 值得推进：选一件 30 分钟内能开始的事。\n3. 给自己充电：留出一小段不被打扰的休息。\n\n小建议：先做第一步，再打开待办清单。要不要把这三件事写得更具体一点？"
    },
    {
      test: /(想法|灵感|清单|整理|头脑风暴|项目)/,
      reply: "先把念头从脑袋里请出来，不用急着评判它们。试试这三列：\n\n• 已确定：现在最想解决的问题是什么？\n• 想尝试：列出 3 个让你有点兴奋的做法。\n• 下一小步：从中挑一件 15 分钟内可以动手的事。\n\n把「想法」变成「下一个动作」，通常就没有那么模糊了。"
    },
    {
      test: /(你好|嗨|哈喽|hello|hi|在吗)/i,
      reply: "你好，很高兴见到你！我刚到这里，也可以当你的灵感搭档。要不先试试：\n\n「帮我规划今天的三件事」\n\n或者告诉我，你现在最想解决的一个小问题是什么？"
    }
  ];

  function makeReply(text) {
    const match = replies.find((item) => item.test.test(text));
    if (match) return match.reply;

    return "我听到了：「" + text.slice(0, 80) + (text.length > 80 ? "…" : "") + "」。\n\n作为本地演示版，我最擅长自我介绍、规划一天和整理想法，你可以换一种说法，或直接试试下面的提示词：\n\n• 帮我写一段自我介绍\n• 帮我规划今天的三件事\n• 帮我把想法整理成清单";
  }

  function renderMessage(text, role) {
    const article = document.createElement("div");
    article.className = "chat-message " + role;

    if (role === "assistant") {
      const avatar = document.createElement("span");
      avatar.className = "avatar small";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = "✦";
      article.appendChild(avatar);
    }

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";
    bubble.textContent = text;
    article.appendChild(bubble);
    messages.appendChild(article);
    messages.scrollTop = messages.scrollHeight;
    return bubble;
  }

  function sendMessage(rawText) {
    const text = rawText.trim();
    if (!text) return;

    renderMessage(text, "user");
    const typing = renderMessage("正在整理思路…", "assistant");
    typing.classList.add("typing");

    window.setTimeout(() => {
      typing.textContent = makeReply(text);
      typing.classList.remove("typing");
      messages.scrollTop = messages.scrollHeight;
    }, 520);
  }

  document.querySelectorAll(".guide-action[data-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
      const prompt = button.dataset.prompt;
      if (!prompt) return;

      input.value = prompt;
      sendMessage(input.value);
      input.value = "";
      document.querySelector("#chat").scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start"
      });
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) {
      input.focus();
      return;
    }
    input.value = "";
    sendMessage(text);
    input.focus();
  });
})();
