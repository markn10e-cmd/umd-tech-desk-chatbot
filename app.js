"use strict";

const conversation = document.querySelector("#conversation");
const interaction = document.querySelector("#interaction");
const reset = document.querySelector("#reset");
const topicGrid = document.querySelector("#topics");
const greeting = "Hi! What tech problem can I help you with today?";
const problemExample = "For example, I sent a print job at McKeldin, but nothing came out.";
const icons = { print: "▤", wifi: "◔", user: "♙", shield: "◈", book: "▣", mail: "✉", vpn: "⌁", zoom: "▸", more: "···" };
let issue = null;
let nextIssueId = 0;

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function button(label, className, onClick) {
  const control = node("button", label, className);
  control.type = "button";
  control.addEventListener("click", onClick);
  return control;
}

function link({ label, url }, className) {
  const anchor = node("a", label, className);
  anchor.href = url;
  if (url.startsWith("https:")) {
    anchor.target = "_blank";
    anchor.rel = "noopener";
  }
  return anchor;
}

function focusContent(element) {
  element.tabIndex = -1;
  element.focus();
}

function say(message, speaker = "bot", label = "") {
  const bubble = node("div", "", "message " + speaker);
  if (label) bubble.append(node("small", label));
  bubble.append(node("p", message));
  conversation.append(bubble);
  return bubble;
}

function textForm({ label, placeholder, submit, handler }) {
  const form = node("form");
  const fieldLabel = node("label", label, "form-title");
  fieldLabel.htmlFor = "problem-input";
  const field = node("textarea");
  field.id = "problem-input";
  field.placeholder = placeholder;
  field.maxLength = 1000;
  field.required = true;
  field.setAttribute("aria-describedby", "privacy form-error");
  const error = node("p", "", "error");
  error.id = "form-error";
  error.setAttribute("role", "status");
  const send = node("button", submit, "primary");
  send.type = "submit";
  const actions = node("div", "", "form-actions");
  actions.append(error, send);
  form.append(fieldLabel, field, actions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = field.value.trim();
    if (!value) {
      error.textContent = "Enter a brief description to continue.";
      field.focus();
      return;
    }
    handler(value);
  });
  field.addEventListener("input", () => { error.textContent = ""; });
  return form;
}

function messageForm(label, placeholder, submit, handler, controls = []) {
  const form = textForm({ label, placeholder, submit, handler });
  interaction.replaceChildren();
  if (controls.length) {
    const choices = node("div", "", "choices");
    choices.append(...controls);
    interaction.append(choices);
    form.style.marginTop = "1rem";
  }
  interaction.append(form);
  return form;
}

function setActiveTopic(topic) {
  for (const item of topicGrid.children) {
    item.setAttribute("aria-pressed", String(item.dataset.topic === topic));
  }
}

function askForIssue(prompt, focus = false) {
  issue = null;
  setActiveTopic(null);
  if (prompt) say(prompt);
  const form = messageForm("Describe your issue", problemExample, "Create Summary", describeIssue);
  if (focus) form.querySelector("textarea").focus();
}

function describeIssue(description, topic = null) {
  issue = {
    id: ++nextIssueId,
    description,
    topic: null,
    details: [],
    suggested: new Set(),
    walkthroughAnswers: new Map(),
    waitingForOutcome: false,
    handoff: null
  };
  reset.hidden = false;
  say(description, "user", "You");
  if (topic && topic !== "other") {
    showQuestion(topic);
    return;
  }
  findTopic(description);
}

function findTopic(text) {
  const ranked = rankTopics(text);
  if (!ranked.length) {
    setActiveTopic("other");
    const prompt = issue.details.length
      ? "I don’t have a matching UMD guide for those details yet. Tell me the service name or exact error, or contact the Service Desk."
      : "What device or campus service is involved, and what happens when you try to use it?";
    focusContent(say(prompt));
    renderReply([
      button("Contact the Service Desk", "secondary", showHandoff)
    ]);
    return;
  }
  const [first, second] = ranked;
  if (second && second[1] >= 5 && first[1] - second[1] <= 1) {
    setActiveTopic(null);
    focusContent(say("Is the main issue with " + topics[first[0]].label + " or " + topics[second[0]].label + "?"));
    renderReply([first, second].map(([topic]) => button(topics[topic].label, "choice", () => showQuestion(topic))));
    return;
  }
  showQuestion(first[0]);
}

function showQuestion(topic) {
  issue.topic = topic;
  setActiveTopic(topic);
  const { label, question, choices } = topics[topic];
  const prompt = say(question, "bot", "Issue summary · " + label);
  const controls = choices.filter(([id]) => canSuggest(id)).map(([id, answer]) =>
    button(answer, "choice", () => chooseFix(id, answer))
  );
  controls.push(button("Something else", "choice", focusReply));
  renderReply(controls, topic === "printing"
    ? "For example, the second-floor printer at McKeldin. I sent the document, but nothing came out."
    : "Tell me what happened.");
  focusContent(prompt);
}

function focusReply() {
  interaction.querySelector("textarea").focus();
}

function renderReply(controls = [], placeholder = "Tell me what happened, or ask about another issue.") {
  return messageForm("Your reply", placeholder, "Send", handleReply, controls);
}

function canSuggest(id) {
  return !issue.suggested.has(id) && !(id === "release" && issue.suggested.has("mckeldin"));
}

function chooseFix(id, answer) {
  say(answer, "user", "You");
  issue.details.push(answer);
  showFix(id);
}

function handleReply(detail) {
  if (issue.waitingForOutcome) {
    const normalized = detail.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\bdidnt\b/g, "didn't").replace(/[.!?]+$/, "");
    if (/^(?:no|nope)(?:[,\s]+(?:it )?(?:still )?(?:did(?:n't| not) (?:fix(?: (?:it|(?:the )?problem))?|work)|isn't working|need help|i still need help))?$|^(?:(?:it|that) )?(?:did(?:n't| not) (?:fix(?: (?:it|(?:the )?problem))?|work)|still (?:doesn't work|isn't working))$/.test(normalized)) {
      recordOutcome(false, detail);
      return;
    }
    if (/^(?:yes|yeah|yep)(?:[,\s]+(?:it worked|it fixed (?:it|the problem)|it's fixed|fixed))?$|^(?:it (?:worked|fixed (?:it|the problem))|it(?: is|'s) fixed|(?:problem )?fixed|fixed (?:the )?problem|that worked)$/.test(normalized)) {
      recordOutcome(true, detail);
      return;
    }
  }

  const retry = issue.suggested.size > 0;
  const currentFix = issue.topic && matchDetail(issue.topic, detail, issue.description, retry);
  const ranked = rankTopics(detail);
  const [best, next] = ranked;
  const current = ranked.find(([topic]) => topic === issue.topic);
  if (issue.topic && best && best[0] !== issue.topic && best[1] >= 5 && best[1] >= (next?.[1] || 0) + 2 &&
      best[1] >= (current?.[1] || 0) + 2 &&
      (!currentFix || (retry && best[1] >= 9))) {
    if (retry) {
      describeIssue(detail);
    } else {
      say(detail, "user", "You");
      issue.details.push(detail);
      findTopic(detail);
    }
    return;
  }

  say(detail, "user", "You");
  issue.details.push(detail);
  issue.waitingForOutcome = false;
  if (!issue.topic) {
    findTopic(ranked.length ? detail : [issue.description, ...issue.details].join(" "));
    return;
  }
  if (currentFix && canSuggest(currentFix)) {
    showFix(currentFix);
  } else if (retry) {
    askForNextDetail(currentFix ? "We already covered that step. What happened when you tried it?" : "What do you see now? The exact error or what changed can help narrow it down.");
  } else {
    focusContent(say("I need one more detail to find the right step."));
    renderReply(topics[issue.topic].choices.map(([id, answer]) => button(answer, "choice", () => chooseFix(id, answer)))
      .concat(button("Contact the Service Desk", "secondary", showHandoff)));
  }
}

function stepList(instructions) {
  const list = node("ol");
  for (const instruction of instructions) list.append(node("li", instruction));
  return list;
}

function showWalkthrough(card, walkthrough, id, activeIssue) {
  const firstStep = node("p", "", "quick-step");
  firstStep.append(node("strong", "Quick first step "), document.createTextNode(walkthrough.quick));

  const details = node("details", "", "walkthrough");
  details.append(node("summary", "Walk me through it"), stepList(walkthrough.steps));
  if (walkthrough.answers) {
    const question = node("p", walkthrough.question, "form-title");
    question.id = "walkthrough-question-" + activeIssue.id + "-" + id;
    const choices = node("div", "", "choices");
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-labelledby", question.id);
    const answerPanel = node("div", "", "walkthrough-answer");
    answerPanel.hidden = true;

    for (const answer of walkthrough.answers) {
      const choice = button(answer.label, "choice", () => {
        for (const option of choices.children) {
          option.setAttribute("aria-pressed", String(option === choice));
        }
        if (issue === activeIssue) activeIssue.walkthroughAnswers.set(id, answer.label);
        answerPanel.replaceChildren(node("h4", answer.label), stepList(answer.steps), link(answer.source));
        answerPanel.hidden = false;
        focusContent(answerPanel.firstElementChild);
      });
      choice.setAttribute("aria-pressed", "false");
      choices.append(choice);
    }
    details.append(question, choices, answerPanel);
  }
  card.append(firstStep, details);
}

function showFix(id) {
  issue.suggested.add(id);
  issue.waitingForOutcome = true;
  const fix = fixes[id];
  const card = node("section", "", "result");
  card.append(node("h3", fix.title));
  const walkthrough = walkthroughs[id];
  if (walkthrough) {
    showWalkthrough(card, walkthrough, id, issue);
  } else {
    card.append(stepList(fix.steps));
  }
  if (fix.action) card.append(link(fix.action, "primary"));
  const references = node("div", "", "references");
  for (const source of fix.sources) references.append(link(source));
  card.append(references);
  conversation.append(card);
  say("Did this fix the problem?");
  renderReply([
    button("Yes, it’s fixed", "primary", () => recordOutcome(true, "Yes, it’s fixed")),
    button("No, I still need help", "secondary", () => recordOutcome(false, "No, I still need help")),
    button("Contact the Service Desk", "secondary", showHandoff)
  ]);
  focusContent(card);
}

function recordOutcome(resolved, reply) {
  say(reply, "user", "You");
  issue.details.push(reply);
  issue.waitingForOutcome = false;
  if (resolved) {
    askForIssue("Glad that worked. What else can I help you with?", true);
    return;
  }
  const question = {
    printing: "Can you see your document in the print queue, or is the job missing?",
    wifi: "Is SecureW2 opening, or are you stuck before you can get online?",
    account: "Were you able to use your recovery email or phone?",
    duo: "What happens at the Duo prompt? Do you see another way to verify?",
    canvas: "What do you see when you open the course or check All Courses?",
    mail: "What happens when you open TERPmail or try to sign in?",
    vpn: "Where does GlobalProtect stop, and what error do you see?",
    zoom: "Is Zoom stuck at sign-in, or are you in the meeting with an audio issue?"
  };
  askForNextDetail(question[issue.topic] || "What happened after you tried the step?");
}

function askForNextDetail(question) {
  const alternatives = nextChoices(issue.topic, issue.suggested);
  const controls = alternatives.map(([id, answer]) => button(answer, "choice", () => chooseFix(id, answer)));
  controls.push(
    button("Contact the Service Desk", "secondary", showHandoff),
    button("Ask about another issue", "secondary", () => askForIssue("What else can I help you with?", true))
  );
  focusContent(say(question));
  renderReply(controls);
}

function showHandoff() {
  const summary = [
    "Topic: " + (issue.topic ? topics[issue.topic].label : "Something else"),
    "Problem: " + issue.description,
    issue.details.length && "Follow-up details:\n" + issue.details.map(detail => "- " + detail).join("\n"),
    issue.walkthroughAnswers.size && "Walkthrough selections:\n" +
      Array.from(issue.walkthroughAnswers, ([id, answer]) => "- " + fixes[id].title + " — " + answer).join("\n"),
    issue.suggested.size && "Suggested steps:\n" + Array.from(issue.suggested, id => "- " + fixes[id].title).join("\n")
  ].filter(Boolean).join("\n\n");

  if (!issue.handoff) issue.handoff = makeHandoff(issue.id);
  const { card, field, status, lastSummary } = issue.handoff;
  if (field.value === lastSummary) {
    field.value = summary;
    issue.handoff.lastSummary = summary;
  }
  status.textContent = "";
  conversation.append(card);
  focusContent(card);
}

function makeHandoff(id) {
  const card = node("section", "", "result handoff");
  card.append(
    node("h3", "Continue with the UMD IT Service Desk"),
    node("p", "Review and copy this summary to include in a support request. You can keep chatting below.")
  );
  const label = node("label", "Support summary", "form-title");
  label.htmlFor = "handoff-summary-" + id;
  label.style.marginTop = ".75rem";
  const field = node("textarea");
  field.id = label.htmlFor;
  const actions = node("div", "", "form-actions");
  const status = node("p", "", "copy-status");
  status.setAttribute("role", "status");
  actions.append(
    button("Copy summary", "secondary", async () => {
      try {
        await navigator.clipboard.writeText(field.value);
        status.textContent = "Summary copied.";
      } catch {
        field.focus();
        field.select();
        status.textContent = "Summary selected. Use your device’s Copy command.";
      }
    }),
    link({ label: "Open support portal", url: guides.contact.url }, "primary"),
    link({ label: "Call 301-405-1500", url: "tel:+13014051500" }, "secondary")
  );
  card.append(label, field, actions, status);
  return { card, field, status, lastSummary: "" };
}

function start(focus) {
  conversation.replaceChildren();
  reset.hidden = true;
  askForIssue(greeting, focus);
}

for (const [topic, info] of Object.entries(topics)) {
  const shortcut = button("", "topic", () => describeIssue(info.label, topic));
  shortcut.dataset.topic = topic;
  shortcut.setAttribute("aria-pressed", "false");
  const icon = node("span", icons[info.icon], "topic-icon");
  icon.setAttribute("aria-hidden", "true");
  shortcut.append(icon, node("span", info.label));
  topicGrid.append(shortcut);
}

for (const source of Object.values(guides)) {
  const item = node("li");
  item.append(link(source));
  document.querySelector("#source-list").append(item);
}
reset.addEventListener("click", () => start(true));
start(false);
